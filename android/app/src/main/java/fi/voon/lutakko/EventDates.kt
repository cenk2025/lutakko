package fi.voon.lutakko

import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import java.time.format.DateTimeParseException
import java.time.temporal.ChronoUnit
import java.util.Locale

/** Whole-day event window in Finnish time, whatever the phone's time zone is. */
data class EventDates(val start: LocalDate, val end: LocalDate) {

    /** "15.–17.7.2027" / "15–17 Jul 2027" */
    fun formatted(lang: Lang): String {
        val sameYear = start.year == end.year
        val sameMonth = sameYear && start.month == end.month
        val (day, month, year) = when (lang) {
            Lang.Fi -> Triple("d.", "d.M.", "d.M.yyyy")
            Lang.En -> Triple("d", "d MMM", "d MMM yyyy")
        }
        val last = end.text(year, lang)
        return when {
            start == end -> last
            sameMonth -> "${start.text(day, lang)}–$last"
            lang == Lang.Fi && sameYear -> "${start.text(month, lang)}–$last"
            else -> "${start.text(if (sameYear) month else year, lang)} – $last"
        }
    }

    private fun LocalDate.text(pattern: String, lang: Lang) =
        format(DateTimeFormatter.ofPattern(pattern, if (lang == Lang.Fi) Locale.forLanguageTag("fi") else Locale.UK))

    fun isOver(today: LocalDate = today()) = today > end

    fun countdown(lang: Lang, today: LocalDate = today()): String? {
        if (isOver(today)) return null
        val days = ChronoUnit.DAYS.between(today, start)
        return when {
            days <= 0 -> lang("Käynnissä nyt", "On now")
            days == 1L -> lang("Huomenna", "Tomorrow")
            else -> lang("$days päivän päästä", "In $days days")
        }
    }

    companion object {
        private val zone = ZoneId.of("Europe/Helsinki")

        fun today(now: Instant = Instant.now()): LocalDate = now.atZone(zone).toLocalDate()

        fun parse(start: String?, end: String?): EventDates? = try {
            if (start == null || end == null) null
            else EventDates(LocalDate.parse(start), LocalDate.parse(end)).takeIf { it.end >= it.start }
        } catch (_: DateTimeParseException) {
            null
        }
    }
}
