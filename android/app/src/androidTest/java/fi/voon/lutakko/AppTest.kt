package fi.voon.lutakko

import android.provider.CalendarContract
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.hasClickAction
import androidx.compose.ui.test.hasScrollToNodeAction
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.v2.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performScrollTo
import androidx.compose.ui.test.performScrollToNode
import androidx.compose.ui.test.performTextInput
import androidx.test.ext.junit.runners.AndroidJUnit4
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import java.time.Instant

/** The main paths through the app, on a phone or emulator. */
@RunWith(AndroidJUnit4::class)
class AppTest {
    @get:Rule val app = createAndroidComposeRule<MainActivity>()

    private val state get() = (app.activity.application as LutakkoApp).state

    @Before fun startInFinnishWithNothingSaved() = app.runOnUiThread {
        state.choose(Lang.Fi)
        state.saved.mapNotNull(state.content::venue).forEach(state::toggleSaved)
    }

    private fun tab(title: String) = app.onNode(hasText(title) and hasClickAction()).performClick()

    @Test fun findsAPlaceAndSavesIt() {
        tab("Paikat")
        app.onNode(hasSetTextAction()).performTextInput("viilu")
        app.onNode(hasText("Viilu", substring = true) and hasClickAction() and !hasSetTextAction()).performClick()
        app.onNodeWithContentDescription("Tallenna").performClick()
        app.onNodeWithContentDescription("Poista tallennetuista").assertIsDisplayed()
        app.onNodeWithContentDescription("Takaisin").performClick()
        tab("Lisää")
        app.onNode(hasText("Viilu", substring = true) and hasClickAction()).assertIsDisplayed()
    }

    @Test fun eventOffersTheCalendar() {
        tab("Tapahtumat")
        val pop = hasText("Suomipop", substring = true) and hasClickAction()
        app.onNode(hasScrollToNodeAction()).performScrollToNode(pop)
        app.onNode(pop).performClick()
        app.onNodeWithText("Lisää kalenteriin").performScrollTo().assertIsDisplayed()
    }

    @Test fun calendarGetsWholeDaysAndNoTimeZoneShift() {
        val rally = checkNotNull(state.content.venue("secto-rally"))
        val dates = checkNotNull(EventDates.parse("2027-07-29", "2027-08-01"))
        val intent = Links.calendarIntent(Lang.Fi, rally, dates)
        fun day(key: String) = Instant.ofEpochMilli(intent.getLongExtra(key, 0)).toString()
        assertEquals("2027-07-29T00:00:00Z", day(CalendarContract.EXTRA_EVENT_BEGIN_TIME))
        assertEquals("2027-08-02T00:00:00Z", day(CalendarContract.EXTRA_EVENT_END_TIME))
        assertTrue(intent.getBooleanExtra(CalendarContract.EXTRA_EVENT_ALL_DAY, false))
        assertEquals(rally.title.fi, intent.getStringExtra(CalendarContract.Events.TITLE))
    }

    @Test fun languageChangesEverywhere() {
        tab("Lisää")
        app.onNodeWithText("English").performScrollTo().performClick()
        tab("Places")
        app.onNodeWithText("Search places").assertIsDisplayed()
    }

    @Test fun mapOpens() {
        tab("Kartta")
        app.onNodeWithContentDescription("Kartta Lutakon paikoista", substring = true).assertIsDisplayed()
    }
}
