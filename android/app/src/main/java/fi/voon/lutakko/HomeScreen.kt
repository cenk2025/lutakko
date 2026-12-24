package fi.voon.lutakko

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp

@Composable
fun HomeScreen(open: (Venue) -> Unit) {
    val lang = LocalLang.current
    val content = LocalAppState.current.content
    val heroHeight = if (LocalConfiguration.current.screenHeightDp < 480) 300.dp else 520.dp
    val scroll = rememberScrollState()
    val heroEnd = with(LocalDensity.current) { (heroHeight - 60.dp).toPx() }
    val heroIsGone by remember(heroEnd) { derivedStateOf { scroll.value > heroEnd } }

    Box(Modifier.fillMaxSize()) {
        Column(
            Modifier.verticalScroll(scroll).padding(bottom = 40.dp),
            verticalArrangement = Arrangement.spacedBy(56.dp),
        ) {
            Hero(Modifier.height(heroHeight))
            val events = content.events()
            val next = events.firstOrNull { it.dates != null }
            if (next != null) NextEvent(next, open)
            Shelf(lang("Tulossa Lutakkoon.", "Coming up in Lutakko."), events.filter { it != next }, open)
            content.placeGroups.forEach { group ->
                Shelf(lang(group.title) + ".", content.places.filter { it.group == group.id }, open)
            }
        }
        StatusBarCover(visible = heroIsGone)
    }
}

@Composable
private fun Hero(modifier: Modifier) {
    val lang = LocalLang.current
    Box(modifier.fillMaxWidth()) {
        Photo("/images/featured/marina-recreation/hero.jpg", Modifier.fillMaxSize())
        Box(
            Modifier.fillMaxSize().background(
                Brush.verticalGradient(listOf(Color.Black.copy(alpha = 0.35f), Color.Transparent, Color.Black.copy(alpha = 0.75f))),
            ),
        )
        Column(
            Modifier.align(Alignment.BottomStart).padding(Theme.margin).padding(bottom = 12.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            Text("Lutakko.", Modifier.semantics { heading() }, style = Type.hero, color = Color.White, maxLines = 1)
            Text(
                lang("Tapahtumat, ravintolat ja saunat Jyväskylän satamassa.", "Events, restaurants and saunas at Jyväskylä harbour."),
                style = Type.lead,
                color = Color.White,
            )
        }
    }
}

@Composable
private fun NextEvent(venue: Venue, open: (Venue) -> Unit) {
    val lang = LocalLang.current
    Column(
        Modifier.padding(horizontal = Theme.margin).widthIn(max = 640.dp),
        verticalArrangement = Arrangement.spacedBy(20.dp),
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
            venue.dates?.countdown(lang)?.let { Text(it, style = Type.headline, color = Theme.colors.accent) }
            SectionTitle(lang("Seuraava tapahtuma.", "Next event."))
        }
        VenueCard(venue, 240.dp, Modifier.fillMaxWidth()) { open(venue) }
    }
}

@Composable
private fun Shelf(title: String, venues: List<Venue>, open: (Venue) -> Unit) {
    if (venues.isEmpty()) return
    Column(verticalArrangement = Arrangement.spacedBy(20.dp)) {
        SectionTitle(title, Modifier.padding(horizontal = Theme.margin))
        // Few cards, so a plain row: it lets them all share the tallest one's height.
        Row(
            Modifier
                .horizontalScroll(rememberScrollState())
                .padding(horizontal = Theme.margin, vertical = 4.dp)
                .height(IntrinsicSize.Max),
            horizontalArrangement = Arrangement.spacedBy(16.dp),
        ) {
            venues.forEach { venue ->
                VenueCard(venue, 170.dp, Modifier.width(280.dp).fillMaxHeight()) { open(venue) }
            }
        }
    }
}
