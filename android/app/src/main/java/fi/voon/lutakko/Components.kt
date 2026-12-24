package fi.voon.lutakko

import androidx.activity.compose.LocalActivity
import androidx.compose.animation.animateContentSize
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.core.view.WindowCompat
import coil3.compose.AsyncImage

private val cardShape = RoundedCornerShape(Theme.radius)

/** White layer on the grey canvas. Depth comes from the layer, not a border. */
@Composable
fun Card(modifier: Modifier = Modifier, onClick: (() -> Unit)? = null, content: @Composable ColumnScope.() -> Unit) {
    Column(
        modifier
            .shadow(3.dp, cardShape, ambientColor = Color.Black.copy(alpha = 0.3f), spotColor = Color.Black.copy(alpha = 0.3f))
            .clip(cardShape)
            .background(Theme.colors.surface)
            .then(if (onClick != null) Modifier.clickable(onClick = onClick) else Modifier),
        content = content,
    )
}

/** Photo from the app itself, else from the website (for photos added later). */
@Composable
fun Photo(path: String, modifier: Modifier = Modifier) {
    // "/images/featured/food-sauna/hero.jpg" -> "food-sauna__hero.jpg"
    val name = path.split("/").takeLast(2).joinToString("__")
    val bundled = name in LocalAppState.current.photos
    AsyncImage(
        model = if (bundled) "file:///android_asset/Photos/$name" else Site.URL.removeSuffix("/") + path,
        contentDescription = null,
        contentScale = ContentScale.Crop,
        modifier = modifier.background(Theme.colors.surface),
    )
}

@Composable
fun SectionTitle(text: String, modifier: Modifier = Modifier) {
    Text(text, modifier.semantics { heading() }, style = Type.title, color = Theme.colors.text)
}

@Composable
fun PrimaryButton(title: String, onClick: () -> Unit) {
    Box(
        Modifier
            .fillMaxWidth()
            .clip(CircleShape)
            .background(Theme.buttonGradient)
            .clickable(role = Role.Button, onClick = onClick)
            .heightIn(min = 52.dp)
            .padding(horizontal = 22.dp, vertical = 12.dp),
        contentAlignment = Alignment.Center,
    ) {
        Text(title, style = Type.headline, color = Color.White)
    }
}

/** Text link whose whole 48 dp high area can be tapped. */
@Composable
fun TextLink(title: String, onClick: () -> Unit) {
    Box(
        Modifier
            .clip(RoundedCornerShape(12.dp))
            .clickable(role = Role.Button, onClick = onClick)
            .heightIn(min = 48.dp),
        contentAlignment = Alignment.CenterStart,
    ) {
        Text(title, style = Type.headline, color = Theme.colors.accent)
    }
}

/** Photo on top, text below. */
@Composable
fun VenueCard(venue: Venue, imageHeight: Dp, modifier: Modifier = Modifier, onClick: () -> Unit) {
    val lang = LocalLang.current
    val eyebrow = venue.dates?.formatted(lang)
        ?: if (venue.isEvent) lang("Päivät vahvistuvat", "Dates to be confirmed") else lang(venue.eyebrow)
    Card(modifier, onClick) {
        Photo(venue.image, Modifier.fillMaxWidth().height(imageHeight))
        Column(Modifier.padding(20.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Text(eyebrow, style = Type.captionStrong, color = Theme.colors.accent)
            Text(lang(venue.title), style = Type.cardTitle, color = Theme.colors.text)
            Text(
                lang(venue.subtitle),
                style = Type.caption,
                color = Theme.colors.textSecondary,
                maxLines = if (hasLargeText()) Int.MAX_VALUE else 3,
                overflow = TextOverflow.Ellipsis,
            )
        }
    }
}

@Composable
fun VenueRow(venue: Venue, modifier: Modifier = Modifier, onClick: () -> Unit) {
    val lang = LocalLang.current
    val photo = @Composable { Photo(venue.image, Modifier.size(84.dp).clip(RoundedCornerShape(18.dp))) }
    val text = @Composable { textModifier: Modifier ->
        Column(textModifier, verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Text(lang(venue.title), style = Type.headline, color = Theme.colors.text)
            Text(venue.dates?.formatted(lang) ?: lang(venue.eyebrow), style = Type.caption, color = Theme.colors.textSecondary)
        }
    }
    Card(modifier.fillMaxWidth(), onClick) {
        // The largest text sizes need the full width, so the photo moves above.
        if (hasLargeText()) {
            Column(Modifier.padding(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                photo()
                text(Modifier)
            }
        } else {
            Row(
                Modifier.padding(12.dp),
                horizontalArrangement = Arrangement.spacedBy(16.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                photo()
                text(Modifier.weight(1f))
                Icon(painterResource(R.drawable.ic_chevron), null, Modifier.size(20.dp), Theme.colors.textSecondary)
            }
        }
    }
}

@Composable
fun FaqList(items: List<FaqItem>) {
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) { items.forEach { FaqCard(it) } }
}

@Composable
private fun FaqCard(item: FaqItem) {
    val lang = LocalLang.current
    var open by rememberSaveable { mutableStateOf(false) }
    val state = if (open) lang("Avattu", "Expanded") else lang("Suljettu", "Collapsed")
    Card(Modifier.fillMaxWidth().semantics { stateDescription = state }, onClick = { open = !open }) {
        Column(Modifier.animateContentSize().padding(horizontal = 20.dp, vertical = 4.dp)) {
            Row(
                Modifier.heightIn(min = 56.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(lang(item.q), Modifier.weight(1f).padding(vertical = 8.dp), style = Type.headline, color = Theme.colors.text)
                Icon(
                    painterResource(R.drawable.ic_expand), null,
                    Modifier.size(24.dp).rotate(if (open) 180f else 0f), Theme.colors.accent,
                )
            }
            if (open) {
                Text(lang(item.a), Modifier.padding(bottom = 16.dp), style = Type.body, color = Theme.colors.textSecondary)
            }
        }
    }
}

@Composable
fun hasLargeText() = LocalDensity.current.fontScale >= 1.5f

/** Keeps the clock readable when text scrolls under it. `below` also covers a row of buttons. */
@Composable
fun StatusBarCover(visible: Boolean = true, below: Dp = 0.dp) {
    if (visible) Box(Modifier.fillMaxWidth().background(Theme.colors.canvas).statusBarsPadding().height(below))
    val activity = LocalActivity.current
    val view = LocalView.current
    val darkIcons = visible && !Theme.colors.isDark
    DisposableEffect(darkIcons, activity) {
        // White icons over a photo, dark ones over the light canvas.
        activity?.window?.let { WindowCompat.getInsetsController(it, view).isAppearanceLightStatusBars = darkIcons }
        onDispose {}
    }
}
