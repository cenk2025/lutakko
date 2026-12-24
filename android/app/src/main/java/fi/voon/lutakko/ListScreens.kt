package fi.voon.lutakko

import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyGridScope
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.text.input.TextFieldLineLimits
import androidx.compose.foundation.text.input.TextFieldState
import androidx.compose.foundation.text.input.clearText
import androidx.compose.foundation.text.input.rememberTextFieldState
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

@Composable
fun EventsScreen(open: (Venue) -> Unit) {
    val lang = LocalLang.current
    val events = LocalAppState.current.content.events()
    TitledGrid(lang("Tapahtumat", "Events"), spacing = 24.dp) {
        items(events, key = { it.slug }) { venue -> VenueCard(venue, 220.dp, Modifier.fillMaxWidth()) { open(venue) } }
    }
}

@Composable
fun PlacesScreen(open: (Venue) -> Unit) {
    val lang = LocalLang.current
    val content = LocalAppState.current.content
    var group by rememberSaveable { mutableStateOf<String?>(null) }
    val search = rememberTextFieldState()
    val query = search.text.toString()
    val results = content.places.filter { venue ->
        (group == null || venue.group == group) && venue.matches(query, lang)
    }

    TitledGrid(lang("Paikat", "Places"), spacing = 14.dp) {
        fullWidth { SearchField(search) }
        fullWidth {
            Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Chip(lang("Kaikki", "All"), group == null) { group = null }
                content.placeGroups.forEach { Chip(lang(it.title), group == it.id) { group = it.id } }
            }
        }
        items(results, key = { it.slug }) { venue -> VenueRow(venue) { open(venue) } }
        if (results.isEmpty()) {
            fullWidth {
                Text(
                    lang("Ei tuloksia. Kokeile toista hakusanaa.", "No results. Try another word."),
                    Modifier.padding(vertical = 24.dp), style = Type.body, color = Theme.colors.textSecondary,
                )
            }
        }
    }
}

fun Venue.matches(query: String, lang: Lang): Boolean =
    query.isBlank() || listOf(title, eyebrow, about).any { lang(it).contains(query.trim(), ignoreCase = true) }

/** Large title that scrolls with the content; one column on a phone, more on wide screens. */
@Composable
private fun TitledGrid(title: String, spacing: Dp, content: LazyGridScope.() -> Unit) {
    val top = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
    Box(Modifier.fillMaxSize()) {
        LazyVerticalGrid(
            GridCells.Adaptive(320.dp),
            contentPadding = PaddingValues(Theme.margin, top + 28.dp, Theme.margin, 32.dp),
            verticalArrangement = Arrangement.spacedBy(spacing),
            horizontalArrangement = Arrangement.spacedBy(spacing),
        ) {
            fullWidth { PageTitle(title) }
            content()
        }
        StatusBarCover()
    }
}

private fun LazyGridScope.fullWidth(content: @Composable () -> Unit) =
    item(span = { GridItemSpan(maxLineSpan) }) { content() }

@Composable
fun PageTitle(title: String) {
    Text(title, Modifier.semantics { heading() }, style = Type.largeTitle, color = Theme.colors.text)
}

@Composable
private fun SearchField(search: TextFieldState) {
    val lang = LocalLang.current
    val focus = LocalFocusManager.current
    val prompt = lang("Hae paikkoja", "Search places")
    BasicTextField(
        state = search,
        modifier = Modifier.fillMaxWidth().semantics { contentDescription = prompt },
        textStyle = Type.body.copy(color = Theme.colors.text),
        cursorBrush = SolidColor(Theme.colors.accent),
        lineLimits = TextFieldLineLimits.SingleLine,
        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
        onKeyboardAction = { focus.clearFocus() },
        decorator = { field ->
            Row(
                Modifier.clip(CircleShape).background(Theme.colors.surface).heightIn(min = 52.dp).padding(start = 18.dp, end = 4.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Icon(painterResource(R.drawable.ic_search), null, Modifier.size(22.dp), Theme.colors.textSecondary)
                Box(Modifier.weight(1f)) {
                    if (search.text.isEmpty()) Text(prompt, style = Type.body, color = Theme.colors.textSecondary)
                    field()
                }
                if (search.text.isNotEmpty()) {
                    IconButton(onClick = { search.clearText() }) {
                        Icon(painterResource(R.drawable.ic_close), lang("Tyhjennä haku", "Clear search"), Modifier.size(22.dp), Theme.colors.textSecondary)
                    }
                }
            }
        },
    )
}

@Composable
fun Chip(title: String, selected: Boolean, onClick: () -> Unit) {
    Box(
        Modifier
            .clip(CircleShape)
            .background(if (selected) Theme.colors.text else Theme.colors.surface)
            .selectable(selected, role = Role.Tab, onClick = onClick)
            .heightIn(min = 48.dp)
            .padding(horizontal = 18.dp),
        contentAlignment = Alignment.Center,
    ) {
        Text(title, style = Type.captionStrong, color = if (selected) Theme.colors.canvas else Theme.colors.text)
    }
}
