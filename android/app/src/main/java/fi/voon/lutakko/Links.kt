package fi.voon.lutakko

import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.CalendarContract
import android.widget.Toast
import androidx.core.net.toUri
import java.time.LocalDate
import java.time.ZoneOffset

/** Everything that opens another app. None of these need a permission. */
object Links {
    fun open(context: Context, lang: Lang, url: String) =
        start(context, lang, Intent(Intent.ACTION_VIEW, url.toUri()))

    fun call(context: Context, lang: Lang, phone: String) =
        start(context, lang, Intent(Intent.ACTION_DIAL, "tel:${phone.filterNot(Char::isWhitespace)}".toUri()))

    fun email(context: Context, lang: Lang, address: String) =
        start(context, lang, Intent(Intent.ACTION_SENDTO, "mailto:$address".toUri()))

    fun share(context: Context, lang: Lang, venue: Venue) {
        val send = Intent(Intent.ACTION_SEND)
            .setType("text/plain")
            .putExtra(Intent.EXTRA_SUBJECT, lang(venue.title))
            .putExtra(Intent.EXTRA_TEXT, venue.webUrl)
        start(context, lang, Intent.createChooser(send, null))
    }

    /** The calendar app's own "new event" screen. This app never reads the calendar. */
    fun addToCalendar(context: Context, lang: Lang, venue: Venue) {
        val dates = venue.dates ?: return
        start(context, lang, calendarIntent(lang, venue, dates))
    }

    fun calendarIntent(lang: Lang, venue: Venue, dates: EventDates): Intent =
        Intent(Intent.ACTION_INSERT, CalendarContract.Events.CONTENT_URI)
            .putExtra(CalendarContract.Events.TITLE, lang(venue.title))
            .putExtra(CalendarContract.Events.EVENT_LOCATION, venue.address)
            .putExtra(CalendarContract.Events.DESCRIPTION, venue.webUrl)
            .putExtra(CalendarContract.EXTRA_EVENT_ALL_DAY, true)
            .putExtra(CalendarContract.EXTRA_EVENT_BEGIN_TIME, dates.start.utcMillis())
            // All-day events end at midnight after the last day.
            .putExtra(CalendarContract.EXTRA_EVENT_END_TIME, dates.end.plusDays(1).utcMillis())

    /** Walking directions. The web address opens Google Maps when it is installed. */
    fun directions(venue: Venue): String? {
        val target = if (venue.latitude != null && venue.longitude != null) {
            "${venue.latitude},${venue.longitude}"
        } else {
            venue.address ?: return null
        }
        return "https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${Uri.encode(target)}"
    }

    private fun LocalDate.utcMillis() = atStartOfDay(ZoneOffset.UTC).toInstant().toEpochMilli()

    private fun start(context: Context, lang: Lang, intent: Intent) {
        try {
            context.startActivity(intent)
        } catch (_: ActivityNotFoundException) {
            val message = lang("Puhelimessa ei ole tähän sopivaa sovellusta.", "No app on this phone can open this.")
            Toast.makeText(context, message, Toast.LENGTH_LONG).show()
        }
    }
}
