package fi.voon.lutakko

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.RectF
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.content.ContextCompat
import androidx.core.graphics.createBitmap
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import kotlinx.coroutines.delay
import org.maplibre.android.MapLibre
import org.maplibre.android.camera.CameraPosition
import org.maplibre.android.geometry.LatLng
import org.maplibre.android.maps.MapLibreMap
import org.maplibre.android.maps.MapLibreMapOptions
import org.maplibre.android.maps.MapView
import org.maplibre.android.maps.Style
import org.maplibre.android.style.expressions.Expression.eq
import org.maplibre.android.style.expressions.Expression.get
import org.maplibre.android.style.expressions.Expression.literal
import org.maplibre.android.style.expressions.Expression.switchCase
import org.maplibre.android.style.layers.Property
import org.maplibre.android.style.layers.PropertyFactory.iconAllowOverlap
import org.maplibre.android.style.layers.PropertyFactory.iconImage
import org.maplibre.android.style.layers.PropertyFactory.iconSize
import org.maplibre.android.style.layers.PropertyFactory.textAnchor
import org.maplibre.android.style.layers.PropertyFactory.textColor
import org.maplibre.android.style.layers.PropertyFactory.textField
import org.maplibre.android.style.layers.PropertyFactory.textFont
import org.maplibre.android.style.layers.PropertyFactory.textHaloColor
import org.maplibre.android.style.layers.PropertyFactory.textHaloWidth
import org.maplibre.android.style.layers.PropertyFactory.textOffset
import org.maplibre.android.style.layers.PropertyFactory.textOptional
import org.maplibre.android.style.layers.PropertyFactory.textSize
import org.maplibre.android.style.layers.SymbolLayer
import org.maplibre.android.style.sources.GeoJsonSource
import org.maplibre.geojson.Feature
import org.maplibre.geojson.FeatureCollection
import org.maplibre.geojson.Point
import kotlin.math.hypot

/** Several places share a building, so one pin can hold more than one. */
data class Pin(val latitude: Double, val longitude: Double, val venues: List<Venue>) {
    val id get() = venues.joinToString("+") { it.slug }

    companion object {
        fun from(places: List<Venue>): List<Pin> = places
            .filter { it.latitude != null && it.longitude != null }
            .groupBy { it.latitude!! to it.longitude!! }
            .map { (at, venues) -> Pin(at.first, at.second, venues) }
    }
}

private const val PINS = "pins"
private val harbour = CameraPosition.Builder().target(LatLng(62.2386, 25.7558)).zoom(14.35).build()
private val pinIcons = mapOf(
    "food-sauna" to R.drawable.ic_restaurant,
    "culture-sports" to R.drawable.ic_music,
    "business-majoitus" to R.drawable.ic_building,
)

@Composable
fun MapScreen(open: (Venue) -> Unit) {
    val lang = LocalLang.current
    val content = LocalAppState.current.content
    val colors = Theme.colors
    val context = LocalContext.current
    val pins = remember(content) { Pin.from(content.places) }

    var selectedId by rememberSaveable { mutableStateOf<String?>(null) }
    var camera by rememberSaveable { mutableStateOf(harbour) }
    var isLate by remember { mutableStateOf(false) }
    var map by remember { mutableStateOf<MapLibreMap?>(null) }
    var style by remember { mutableStateOf<Style?>(null) }
    val view = rememberMapView(context)

    LaunchedEffect(view) {
        view.getMapAsync { ready ->
            ready.cameraPosition = camera
            ready.uiSettings.isLogoEnabled = false
            ready.uiSettings.setAttributionMargins((16 * context.resources.displayMetrics.density).toInt(), 0, 0, (16 * context.resources.displayMetrics.density).toInt())
            ready.uiSettings.isRotateGesturesEnabled = false
            ready.uiSettings.isTiltGesturesEnabled = false
            ready.addOnCameraIdleListener { camera = ready.cameraPosition }
            ready.addOnMapClickListener { at ->
                val point = ready.projection.toScreenLocation(at)
                val reach = 22 * context.resources.displayMetrics.density
                val area = RectF(point.x - reach, point.y - reach, point.x + reach, point.y + reach)
                // Pins can overlap, so take the one closest to the finger.
                selectedId = ready.queryRenderedFeatures(area, PINS)
                    .minByOrNull { feature ->
                        val pin = feature.geometry() as Point
                        val on = ready.projection.toScreenLocation(LatLng(pin.latitude(), pin.longitude()))
                        hypot(on.x - point.x, on.y - point.y)
                    }
                    ?.getStringProperty("id")
                true
            }
            map = ready
        }
    }
    LaunchedEffect(map, colors.isDark) {
        style = null
        val name = if (colors.isDark) "dark" else "positron"
        map?.setStyle("https://tiles.openfreemap.org/styles/$name") {
            style = it
        }
    }
    LaunchedEffect(style) {
        // Without a connection the map keeps trying and reports nothing.
        isLate = false
        if (style == null) {
            delay(4_000)
            isLate = true
        }
    }
    LaunchedEffect(style, pins, lang) {
        style?.showPins(context, pins, lang, colors)
    }
    LaunchedEffect(style, pins, lang, selectedId) {
        style?.getLayer(PINS)?.setProperties(
            iconSize(switchCase(eq(get("id"), literal(selectedId.orEmpty())), literal(1.3f), literal(1f))),
        )
    }

    Box(Modifier.fillMaxSize().background(colors.canvas)) {
        val description = lang(
            "Kartta Lutakon paikoista. Samat paikat ovat luettelona Paikat-välilehdellä.",
            "Map of the places in Lutakko. The Places tab has the same places as a list.",
        )
        AndroidView({ view }, Modifier.fillMaxSize().semantics { contentDescription = description })
        StatusBarCover()
        if (isLate) {
            Card(Modifier.align(Alignment.Center).padding(Theme.margin)) {
                Text(
                    lang("Kartta tarvitsee verkkoyhteyden.", "The map needs a network connection."),
                    Modifier.padding(24.dp), style = Type.body, color = colors.text,
                )
            }
        }
        pins.find { it.id == selectedId }?.let { pin ->
            Column(
                Modifier
                    .align(Alignment.BottomCenter)
                    .widthIn(max = 640.dp)
                    .heightIn(max = 340.dp)
                    .verticalScroll(rememberScrollState())
                    .padding(Theme.margin),
                verticalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                pin.venues.forEach { venue -> VenueRow(venue) { open(venue) } }
            }
        }
    }
}

@Composable
private fun rememberMapView(context: Context): MapView {
    val view = remember {
        MapLibre.getInstance(context)
        // A texture moves with page transitions; the default surface would not.
        MapView(context, MapLibreMapOptions.createFromAttributes(context).textureMode(true)).apply { onCreate(null) }
    }
    val lifecycle = LocalLifecycleOwner.current.lifecycle
    DisposableEffect(lifecycle, view) {
        val observer = LifecycleEventObserver { _, event ->
            when (event) {
                Lifecycle.Event.ON_START -> view.onStart()
                Lifecycle.Event.ON_RESUME -> view.onResume()
                Lifecycle.Event.ON_PAUSE -> view.onPause()
                Lifecycle.Event.ON_STOP -> view.onStop()
                else -> {}
            }
        }
        lifecycle.addObserver(observer)
        onDispose {
            lifecycle.removeObserver(observer)
            if (lifecycle.currentState.isAtLeast(Lifecycle.State.RESUMED)) view.onPause()
            if (lifecycle.currentState.isAtLeast(Lifecycle.State.STARTED)) view.onStop()
            view.onDestroy()
        }
    }
    return view
}

private fun Style.showPins(context: Context, pins: List<Pin>, lang: Lang, colors: Palette) {
    val features = FeatureCollection.fromFeatures(
        pins.map { pin ->
            Feature.fromGeometry(Point.fromLngLat(pin.longitude, pin.latitude)).apply {
                addStringProperty("id", pin.id)
                addStringProperty("icon", pin.venues.first().group.takeIf { it in pinIcons } ?: "business-majoitus")
                addStringProperty("title", pin.venues.joinToString("\n") { lang(it.title) })
            }
        },
    )
    getSourceAs<GeoJsonSource>(PINS)?.let {
        it.setGeoJson(features)
        return
    }
    pinIcons.forEach { (group, icon) -> addImage(group, pinBitmap(context, icon, colors)) }
    addSource(GeoJsonSource(PINS, features))
    addLayer(
        SymbolLayer(PINS, PINS).withProperties(
            iconImage(get("icon")),
            iconAllowOverlap(true),
            textField(get("title")),
            textFont(arrayOf("Noto Sans Regular")),
            textSize(13f),
            textAnchor(Property.TEXT_ANCHOR_TOP),
            textOffset(arrayOf(0f, 1.6f)),
            textOptional(true),
            textColor(colors.text.toArgb()),
            textHaloColor(colors.canvas.toArgb()),
            textHaloWidth(1.5f),
        ),
    )
}

/** White symbol on an accent circle, 36 dp wide. */
private fun pinBitmap(context: Context, icon: Int, colors: Palette): Bitmap {
    val density = context.resources.displayMetrics.density
    val size = (36 * density).toInt()
    val bitmap = createBitmap(size, size)
    val canvas = Canvas(bitmap)
    val paint = Paint(Paint.ANTI_ALIAS_FLAG)
    paint.color = colors.surface.toArgb()
    canvas.drawCircle(size / 2f, size / 2f, size / 2f, paint)
    paint.color = 0xFFD81B47.toInt()
    canvas.drawCircle(size / 2f, size / 2f, size / 2f - 2 * density, paint)
    val inset = (9 * density).toInt()
    ContextCompat.getDrawable(context, icon)?.apply {
        setBounds(inset, inset, size - inset, size - inset)
        draw(canvas)
    }
    return bitmap
}
