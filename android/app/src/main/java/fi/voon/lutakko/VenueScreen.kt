package fi.voon.lutakko

import androidx.annotation.DrawableRes
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp

@Composable
fun VenueScreen(venue: Venue, onBack: () -> Unit) {
    val lang = LocalLang.current
    val state = LocalAppState.current
    val photoHeight = if (LocalConfiguration.current.screenHeightDp < 480) 240.dp else 360.dp
    val scroll = rememberScrollState()
    val photoEnd = with(LocalDensity.current) { (photoHeight - 100.dp).toPx() }
    val photoIsGone by remember(photoEnd) { derivedStateOf { scroll.value > photoEnd } }

    Box(Modifier.fillMaxSize().background(Theme.colors.canvas)) {
        Column(Modifier.verticalScroll(scroll), horizontalAlignment = Alignment.CenterHorizontally) {
            Box {
                Photo(venue.image, Modifier.fillMaxWidth().height(photoHeight))
                Box(Modifier.fillMaxWidth().height(120.dp).background(Brush.verticalGradient(listOf(Color.Black.copy(alpha = 0.5f), Color.Transparent))))
            }
            Column(
                Modifier.widthIn(max = 720.dp).fillMaxWidth().padding(horizontal = Theme.margin, vertical = 28.dp).navigationBarsPadding(),
                verticalArrangement = Arrangement.spacedBy(44.dp),
            ) {
                Column(verticalArrangement = Arrangement.spacedBy(28.dp)) {
                    Header(venue)
                    Actions(venue)
                }
                if (venue.facts.isNotEmpty()) Facts(venue.facts)
                if (venue.lineup.isNotEmpty()) Lineup(venue.lineup)
                About(venue)
                if (venue.showsStay) StaySection(state.content.stay)
                if (venue.faq.isNotEmpty()) Section(lang("Hyvä tietää.", "Good to know.")) { FaqList(venue.faq) }
            }
        }
        StatusBarCover(visible = photoIsGone, below = 64.dp)
        TopButtons(venue, onBack)
    }
}

@Composable
private fun TopButtons(venue: Venue, onBack: () -> Unit) {
    val lang = LocalLang.current
    val state = LocalAppState.current
    val context = LocalContext.current
    val isSaved = venue.slug in state.saved
    Row(
        Modifier.fillMaxWidth().statusBarsPadding().padding(horizontal = 16.dp, vertical = 8.dp),
        horizontalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        RoundButton(R.drawable.ic_back, lang("Takaisin", "Back"), onBack)
        Spacer(Modifier.weight(1f))
        RoundButton(
            if (isSaved) R.drawable.ic_heart_fill else R.drawable.ic_heart,
            if (isSaved) lang("Poista tallennetuista", "Remove from saved") else lang("Tallenna", "Save"),
        ) { state.toggleSaved(venue) }
        RoundButton(R.drawable.ic_share, lang("Jaa", "Share")) { Links.share(context, lang, venue) }
    }
}

@Composable
private fun RoundButton(@DrawableRes icon: Int, label: String, onClick: () -> Unit) {
    Box(
        Modifier
            .shadow(4.dp, CircleShape)
            .clip(CircleShape)
            .background(Theme.colors.surface)
            .clickable(role = Role.Button, onClick = onClick)
            .semantics { contentDescription = label }
            .size(48.dp),
        contentAlignment = Alignment.Center,
    ) {
        Icon(painterResource(icon), null, Modifier.size(24.dp), Theme.colors.text)
    }
}

@Composable
private fun Header(venue: Venue) {
    val lang = LocalLang.current
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        Text(venue.dates?.formatted(lang) ?: lang(venue.eyebrow), style = Type.headline, color = Theme.colors.accent)
        Text(lang(venue.title), Modifier.semantics { heading() }, style = Type.largeTitle, color = Theme.colors.text)
        Text(lang(venue.subtitle), style = Type.lead, color = Theme.colors.textSecondary)
    }
}

/** One primary action per page, the rest as text links. */
@Composable
private fun Actions(venue: Venue) {
    val lang = LocalLang.current
    val context = LocalContext.current
    val directions = Links.directions(venue)
    val hasDates = venue.dates != null
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        if (hasDates) {
            PrimaryButton(lang("Lisää kalenteriin", "Add to calendar")) { Links.addToCalendar(context, lang, venue) }
        } else if (directions != null) {
            PrimaryButton(lang("Reittiohjeet", "Directions")) { Links.open(context, lang, directions) }
        }
        FlowRow(horizontalArrangement = Arrangement.spacedBy(24.dp)) {
            if (hasDates && directions != null) {
                TextLink(lang("Reittiohjeet", "Directions")) { Links.open(context, lang, directions) }
            }
            venue.url?.let { TextLink(lang("Verkkosivu", "Website")) { Links.open(context, lang, it) } }
            venue.phone?.let { TextLink(lang("Soita", "Call")) { Links.call(context, lang, it) } }
            venue.email?.let { TextLink(lang("Sähköposti", "Email")) { Links.email(context, lang, it) } }
        }
    }
}

@Composable
private fun Section(title: String, content: @Composable ColumnScope.() -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(18.dp)) {
        SectionTitle(title)
        content()
    }
}

@Composable
private fun Facts(facts: List<Fact>) {
    val lang = LocalLang.current
    Card(Modifier.fillMaxWidth()) {
        Column(Modifier.padding(24.dp), verticalArrangement = Arrangement.spacedBy(18.dp)) {
            facts.forEach { fact ->
                Column(Modifier.semantics(mergeDescendants = true) {}, verticalArrangement = Arrangement.spacedBy(2.dp)) {
                    Text(lang(fact.label), style = Type.caption, color = Theme.colors.textSecondary)
                    Text(lang(fact.value), style = Type.body, color = Theme.colors.text)
                }
            }
        }
    }
}

@Composable
private fun Lineup(artists: List<String>) {
    val lang = LocalLang.current
    Section(lang("Esiintyjät.", "Line-up.")) {
        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            artists.forEach { Text(it, style = Type.cardTitle, color = Theme.colors.text) }
        }
        Text(lang("Tähän mennessä julkistetut artistit.", "Artists announced so far."), style = Type.caption, color = Theme.colors.textSecondary)
    }
}

@Composable
private fun About(venue: Venue) {
    val lang = LocalLang.current
    val highlights = if (lang == Lang.Fi) venue.highlights.fi else venue.highlights.en
    Section(lang("Tietoa.", "About.")) {
        Text(lang(venue.about), style = Type.body, color = Theme.colors.text)
        Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
            highlights.forEach { line ->
                Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Icon(painterResource(R.drawable.ic_check), null, Modifier.padding(top = 2.dp).size(20.dp), Theme.colors.accent)
                    Text(line, style = Type.body, color = Theme.colors.text)
                }
            }
        }
    }
}

@Composable
private fun StaySection(stay: Stay) {
    val lang = LocalLang.current
    val context = LocalContext.current
    Section(lang("Majoitus.", "Where to stay.")) {
        stay.prices.forEach { price ->
            Column(Modifier.semantics(mergeDescendants = true) {}, verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text(lang("noin ${price.value}", "about ${price.value}"), style = Type.largeTitle, color = Theme.colors.accent)
                Text(lang(price.label), style = Type.headline, color = Theme.colors.text)
                Text(lang(price.note), style = Type.caption, color = Theme.colors.textSecondary)
            }
        }
        Text(
            lang("Tapahtumaviikonloppuna hinnat voivat olla selvästi korkeampia.", "Prices can be clearly higher on an event weekend."),
            style = Type.caption, color = Theme.colors.textSecondary,
        )
        Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
            (stay.hotels + stay.rentals).forEach { place ->
                Card(Modifier.fillMaxWidth(), onClick = { Links.open(context, lang, place.url) }) {
                    Row(
                        Modifier.padding(20.dp),
                        horizontalArrangement = Arrangement.spacedBy(12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                            Text(place.name, style = Type.headline, color = Theme.colors.text)
                            Text(
                                listOfNotNull(place.address, lang(place.note)).joinToString(" · "),
                                style = Type.caption, color = Theme.colors.textSecondary,
                            )
                        }
                        Icon(painterResource(R.drawable.ic_outward), null, Modifier.size(20.dp), Theme.colors.accent)
                    }
                }
            }
        }
    }
}
