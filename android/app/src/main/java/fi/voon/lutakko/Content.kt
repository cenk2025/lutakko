package fi.voon.lutakko

import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json
import java.time.LocalDate

/** Mirrors lib/appContent.ts on the website (/app-content.json). */
@Serializable
data class AppContent(
    val schemaVersion: Int,
    val groups: List<VenueGroup>,
    val venues: List<Venue>,
    val stay: Stay,
    val faq: List<FaqItem>,
) {
    val places get() = venues.filter { !it.isEvent }
    val placeGroups get() = groups.filter { it.id != VenueGroup.EVENTS }

    fun venue(slug: String) = venues.find { it.slug == slug }

    /** Upcoming first by date, then events whose dates are not announced. Past ones are dropped. */
    fun events(today: LocalDate = EventDates.today()): List<Venue> = venues
        .filter { it.isEvent && it.dates?.isOver(today) != true }
        .sortedBy { it.dates?.start ?: LocalDate.MAX }

    companion object {
        const val SUPPORTED_SCHEMA = 1
        private val json = Json { ignoreUnknownKeys = true }

        /** Rejects broken or newer-format feeds so the app keeps its last good copy. */
        fun decode(text: String): AppContent? = try {
            json.decodeFromString<AppContent>(text)
                .takeIf { it.schemaVersion == SUPPORTED_SCHEMA && it.venues.isNotEmpty() }
        } catch (_: IllegalArgumentException) {
            null
        }
    }
}

@Serializable
data class VenueGroup(val id: String, val title: LocalizedText) {
    companion object {
        const val EVENTS = "events"
    }
}

@Serializable
data class FaqItem(val q: LocalizedText, val a: LocalizedText)

@Serializable
data class Fact(val label: LocalizedText, val value: LocalizedText)

@Serializable
data class Highlights(val fi: List<String>, val en: List<String>)

@Serializable
data class Venue(
    val slug: String,
    val group: String,
    val title: LocalizedText,
    val eyebrow: LocalizedText,
    val subtitle: LocalizedText,
    val about: LocalizedText,
    val highlights: Highlights,
    val image: String,
    val url: String? = null,
    val email: String? = null,
    val phone: String? = null,
    val address: String? = null,
    val latitude: Double? = null,
    val longitude: Double? = null,
    val startDate: String? = null,
    val endDate: String? = null,
    val facts: List<Fact>,
    val lineup: List<String>,
    val faq: List<FaqItem>,
    val showsStay: Boolean,
) {
    val isEvent get() = group == VenueGroup.EVENTS
    val dates get() = EventDates.parse(startDate, endDate)
    val webUrl get() = "${Site.URL}venues/$slug/"
}

@Serializable
data class Stay(val prices: List<Price>, val hotels: List<Place>, val rentals: List<Place>) {
    @Serializable
    data class Price(val value: String, val label: LocalizedText, val note: LocalizedText)

    /** The address is missing for booking sites such as Airbnb. */
    @Serializable
    data class Place(val name: String, val address: String? = null, val note: LocalizedText, val url: String)
}

object Site {
    const val URL = "https://lutakko.info/"
    const val CONTENT = "https://lutakko.info/app-content.json"
    const val EMAIL = "info@lutakko.info"

    /** Both languages live on one page, English further down at `#en`. */
    fun support(lang: Lang) = page("tuki", lang)
    fun privacy(lang: Lang) = page("tietosuoja", lang)

    private fun page(path: String, lang: Lang) = "$URL$path/" + if (lang == Lang.En) "#en" else ""
}
