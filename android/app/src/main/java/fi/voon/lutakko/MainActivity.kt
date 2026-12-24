package fi.voon.lutakko

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.annotation.DrawableRes
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.currentStateAsState
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import kotlinx.coroutines.launch

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        val state = (application as LutakkoApp).state
        lifecycleScope.launch { repeatOnLifecycle(Lifecycle.State.STARTED) { state.refresh() } }
        setContent {
            LutakkoTheme {
                CompositionLocalProvider(LocalAppState provides state, LocalLang provides state.lang) { Root() }
            }
        }
    }
}

private enum class Tab(@param:DrawableRes val icon: Int, val title: LocalizedText) {
    Home(R.drawable.ic_home, LocalizedText("Etusivu", "Home")),
    Events(R.drawable.ic_calendar, LocalizedText("Tapahtumat", "Events")),
    Places(R.drawable.ic_restaurant, LocalizedText("Paikat", "Places")),
    Map(R.drawable.ic_map, LocalizedText("Kartta", "Map")),
    More(R.drawable.ic_more, LocalizedText("Lisää", "More")),
}

@Composable
private fun Root() {
    val nav = rememberNavController()
    val entry by nav.currentBackStackEntryAsState()
    val tab = Tab.entries.find { it.name == entry?.destination?.route }

    val sides = WindowInsets.safeDrawing.only(WindowInsetsSides.Horizontal)
    Column(Modifier.fillMaxSize().background(Theme.colors.canvas).windowInsetsPadding(sides)) {
        Box(Modifier.weight(1f)) { Screens(nav) }
        if (tab != null) TabBar(tab) { nav.select(it) }
    }
}

@Composable
private fun Screens(nav: NavHostController) {
    val content = LocalAppState.current.content
    NavHost(nav, startDestination = Tab.Home.name) {
        Tab.entries.forEach { tab ->
            composable(tab.name) { entry ->
                // A quick second tap must not open the same page twice.
                val lifecycle by entry.lifecycle.currentStateAsState()
                val open = { venue: Venue -> if (lifecycle == Lifecycle.State.RESUMED) nav.navigate("venue/${venue.slug}") }
                when (tab) {
                    Tab.Home -> HomeScreen(open)
                    Tab.Events -> EventsScreen(open)
                    Tab.Places -> PlacesScreen(open)
                    Tab.Map -> MapScreen(open)
                    Tab.More -> MoreScreen(open)
                }
            }
        }
        composable("venue/{slug}") { entry ->
            val venue = entry.arguments?.getString("slug")?.let(content::venue)
            if (venue != null) VenueScreen(venue, onBack = { nav.popBackStack(entry.destination.id, inclusive = true) })
        }
    }
}

private fun NavHostController.select(tab: Tab) = navigate(tab.name) {
    popUpTo(graph.findStartDestination().id) { saveState = true }
    launchSingleTop = true
    restoreState = true
}

@Composable
private fun TabBar(selected: Tab, onSelect: (Tab) -> Unit) {
    val lang = LocalLang.current
    // Five labels share the width, so they stop growing a little above the normal size.
    val labelSize = 12.sp * (1.15f / LocalDensity.current.fontScale).coerceAtMost(1f)
    NavigationBar(containerColor = Theme.colors.surface, tonalElevation = 0.dp) {
        Tab.entries.forEach { tab ->
            NavigationBarItem(
                selected = tab == selected,
                onClick = { onSelect(tab) },
                icon = { Icon(painterResource(tab.icon), null, Modifier.size(24.dp)) },
                label = { Text(lang(tab.title), fontSize = labelSize, letterSpacing = 0.sp, maxLines = 1, overflow = TextOverflow.Ellipsis) },
                colors = NavigationBarItemDefaults.colors(
                    selectedIconColor = Theme.colors.accent,
                    selectedTextColor = Theme.colors.accent,
                    indicatorColor = Theme.colors.accent.copy(alpha = 0.12f),
                    unselectedIconColor = Theme.colors.textSecondary,
                    unselectedTextColor = Theme.colors.textSecondary,
                ),
            )
        }
    }
}
