package fi.voon.lutakko

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File
import java.time.Instant
import java.time.LocalDate

/** Runs against the content.json and photos that ship inside the app. */
class ContentTest {
    private val resources = File("../../ios/Lutakko/Resources")
    private val text = File(resources, "content.json").readText()
    private val content = checkNotNull(AppContent.decode(text))

    @Test fun bundledContentIsComplete() {
        assertTrue(content.venues.size >= 30)
        assertTrue(content.stay.hotels.isNotEmpty())
        content.venues.forEach { venue ->
            val photo = venue.image.split("/").takeLast(2).joinToString("__")
            assertTrue("${venue.slug} has no bundled photo", File(resources, "Photos/$photo").exists())
            assertTrue("${venue.slug} is in no tab", venue.isEvent || content.placeGroups.any { it.id == venue.group })
        }
    }

    @Test fun eventsAreSortedAndPastOnesDropped() {
        val before = content.events(LocalDate.parse("2026-12-24"))
        assertEquals(content.venues.filter { it.isEvent }.toSet(), before.toSet())
        val dated = before.mapNotNull { it.dates?.start }
        assertEquals(dated.sorted(), dated)
        assertTrue("events without dates come last", before.drop(dated.size).all { it.dates == null })

        assertTrue(content.events(LocalDate.parse("2027-07-17")).any { it.slug == "suomipop" })
        assertFalse(content.events(LocalDate.parse("2027-07-18")).any { it.slug == "suomipop" })
    }

    @Test fun rejectsBrokenOrNewerFeeds() {
        assertNull(AppContent.decode("<html>"))
        assertNull(AppContent.decode("{}"))
        assertNull(AppContent.decode(text.replace("\"schemaVersion\": 1", "\"schemaVersion\": 2")))
    }

    @Test fun acceptsFieldsAddedLater() {
        assertNotNull(AppContent.decode(text.replaceFirst("{", "{\"addedLater\": true,")))
    }

    @Test fun visibleCopyHasNoSalesLines() {
        val lines = content.faq.flatMap { listOf(it.q.fi, it.a.fi, it.a.en) } + content.venues
            // Reserved Gym rents by the hour and Morton takes groups: their own service, not ours.
            .filter { it.slug !in setOf("reserved-gym", "morton") }
            .flatMap { v -> v.highlights.fi + v.facts.map { it.label.fi } + v.faq.map { it.q.fi } }
        lines.forEach { line ->
            listOf("liput", "varau", "booking", "sponsor").forEach { assertFalse(line, line.contains(it, ignoreCase = true)) }
        }
    }

    @Test fun placesInOneBuildingShareAPin() {
        val pins = Pin.from(content.places)
        assertEquals(content.places.count { it.latitude != null }, pins.sumOf { it.venues.size })
        assertTrue(pins.single { p -> p.venues.any { it.slug == "hiisi" } }.venues.any { it.slug == "tanssisali-lutakko" })
    }

    @Test fun searchUsesTheChosenLanguage() {
        val viilu = checkNotNull(content.venue("viilu"))
        assertTrue(viilu.matches(" VIILU ", Lang.Fi))
        assertTrue(viilu.matches("", Lang.En))
        assertFalse(viilu.matches("qwerty", Lang.En))
    }

    @Test fun webAddresses() {
        assertEquals("https://lutakko.info/venues/suomipop/", content.venue("suomipop")?.webUrl)
        assertEquals("https://lutakko.info/tietosuoja/", Site.privacy(Lang.Fi))
        assertEquals("https://lutakko.info/tuki/#en", Site.support(Lang.En))
    }
}

class EventDatesTest {
    private val rally = checkNotNull(EventDates.parse("2027-07-29", "2027-08-01"))

    @Test fun countsDownInFinnishDays() {
        assertEquals("Huomenna", rally.countdown(Lang.Fi, LocalDate.parse("2027-07-28")))
        assertEquals("In 2 days", rally.countdown(Lang.En, LocalDate.parse("2027-07-27")))
        assertEquals("On now", rally.countdown(Lang.En, LocalDate.parse("2027-08-01")))
        assertNull(rally.countdown(Lang.En, LocalDate.parse("2027-08-02")))
        // 22:30 UTC is already the next day in Finland.
        assertEquals(LocalDate.parse("2027-07-28"), EventDates.today(Instant.parse("2027-07-27T22:30:00Z")))
    }

    @Test fun formatsForBothLanguages() {
        assertEquals("29.7.–1.8.2027", rally.formatted(Lang.Fi))
        assertEquals("29 Jul – 1 Aug 2027", rally.formatted(Lang.En))
        val pop = checkNotNull(EventDates.parse("2027-07-15", "2027-07-17"))
        assertEquals("15.–17.7.2027", pop.formatted(Lang.Fi))
        assertEquals("15–17 Jul 2027", pop.formatted(Lang.En))
        assertEquals("5.6.2027", EventDates.parse("2027-06-05", "2027-06-05")?.formatted(Lang.Fi))
        assertEquals("30 Dec 2027 – 2 Jan 2028", EventDates.parse("2027-12-30", "2028-01-02")?.formatted(Lang.En))
    }

    @Test fun rejectsBadDates() {
        assertNull(EventDates.parse("2027-08-01", "2027-07-29"))
        assertNull(EventDates.parse("soon", "2027-07-29"))
        assertNull(EventDates.parse(null, null))
    }
}
