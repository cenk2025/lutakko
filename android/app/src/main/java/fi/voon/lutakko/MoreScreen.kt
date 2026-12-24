package fi.voon.lutakko

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp

@Composable
fun MoreScreen(open: (Venue) -> Unit) {
    val lang = LocalLang.current
    val state = LocalAppState.current
    val saved = state.saved.mapNotNull(state.content::venue)

    Box(Modifier.fillMaxSize()) {
        Column(
            Modifier
                .verticalScroll(rememberScrollState())
                .statusBarsPadding()
                .padding(horizontal = Theme.margin, vertical = 28.dp)
                .widthIn(max = 720.dp),
            verticalArrangement = Arrangement.spacedBy(48.dp),
        ) {
            PageTitle(lang("Lisää", "More"))
            Section(lang("Tallennetut.", "Saved.")) {
                if (saved.isEmpty()) {
                    Text(
                        lang("Tallenna paikka tai tapahtuma sydämellä, niin löydät sen täältä.", "Save a place or event with the heart and find it here."),
                        style = Type.body, color = Theme.colors.textSecondary,
                    )
                }
                saved.forEach { venue -> VenueRow(venue) { open(venue) } }
            }
            Section(lang("Kieli.", "Language.")) {
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Lang.entries.forEach { Chip(it.label, it == lang) { state.choose(it) } }
                }
            }
            Section(lang("Lutakko lyhyesti.", "Lutakko in brief.")) { FaqList(state.content.faq) }
            Support()
            About()
        }
        StatusBarCover()
    }
}

@Composable
private fun Section(title: String, content: @Composable ColumnScope.() -> Unit) {
    Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        SectionTitle(title)
        content()
    }
}

@Composable
private fun Support() {
    val lang = LocalLang.current
    val context = LocalContext.current
    Section(lang("Tuki ja tietosuoja.", "Support and privacy.")) {
        Column {
            TextLink(lang("Tuki", "Support")) { Links.open(context, lang, Site.support(lang)) }
            TextLink(lang("Tietosuojaseloste", "Privacy policy")) { Links.open(context, lang, Site.privacy(lang)) }
            TextLink(Site.EMAIL) { Links.email(context, lang, Site.EMAIL) }
        }
    }
}

@Composable
private fun About() {
    val lang = LocalLang.current
    val context = LocalContext.current
    val version = "${BuildConfig.VERSION_NAME} (${BuildConfig.VERSION_CODE})"
    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
        Image(painterResource(R.drawable.voon_logo), "VOON IQ", Modifier.padding(bottom = 12.dp).height(32.dp))
        listOf(
            lang("Sovelluksen on tehnyt VOON IQ Jyväskylässä.", "Made in Jyväskylä by VOON IQ."),
            lang("Kuvat: Cenk Yakinlar", "Photos: Cenk Yakinlar"),
            lang("Kartta: OpenFreeMap, © OpenMapTiles, © OpenStreetMap", "Map: OpenFreeMap, © OpenMapTiles, © OpenStreetMap"),
            lang("Versio $version", "Version $version"),
        ).forEach { Text(it, style = Type.caption, color = Theme.colors.textSecondary) }
        TextLink("lutakko.info") { Links.open(context, lang, Site.URL) }
    }
}
