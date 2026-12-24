package fi.voon.lutakko

import android.app.Application
import android.content.Context
import android.os.SystemClock
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.core.content.edit
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.util.Locale

class LutakkoApp : Application() {
    val state by lazy { AppState(this) }
}

/** Content, language and saved places. Everything except the content feed stays on the phone. */
class AppState(context: Context) {
    private val assets = context.assets
    private val prefs = context.getSharedPreferences("lutakko", Context.MODE_PRIVATE)

    // Per build, so an app update never falls back to content older than its own.
    private val cache = File(context.cacheDir, "content-${BuildConfig.VERSION_CODE}.json")
    private var refreshedAt: Long? = null

    val photos: Set<String> = assets.list("Photos").orEmpty().toSet()

    /** The newest content available: last download, else the bundled copy. */
    var content by mutableStateOf(cached() ?: bundled())
        private set

    var lang by mutableStateOf(
        prefs.getString("lang", null)?.let { saved -> Lang.entries.find { it.name == saved } }
            ?: if (Locale.getDefault().language == "en") Lang.En else Lang.Fi,
    )
        private set

    /** Slugs in the order they were saved. */
    var saved by mutableStateOf(prefs.getString("saved", "").orEmpty().split(",").filter { it.isNotEmpty() })
        private set

    fun choose(lang: Lang) {
        this.lang = lang
        prefs.edit { putString("lang", lang.name) }
    }

    fun toggleSaved(venue: Venue) {
        saved = if (venue.slug in saved) saved - venue.slug else saved + venue.slug
        prefs.edit { putString("saved", saved.joinToString(",")) }
    }

    /** Fetches the live content, at most twice an hour. */
    suspend fun refresh() {
        val now = SystemClock.elapsedRealtime()
        if (refreshedAt?.let { now - it < 30 * 60_000 } == true) return
        val fresh = withContext(Dispatchers.IO) {
            download()?.let { text -> AppContent.decode(text)?.also { store(text) } }
        } ?: return
        refreshedAt = now
        content = fresh
    }

    private fun download(): String? = try {
        val connection = URL(Site.CONTENT).openConnection() as HttpURLConnection
        connection.connectTimeout = 15_000
        connection.readTimeout = 15_000
        try {
            if (connection.responseCode == 200) connection.inputStream.bufferedReader().readText() else null
        } finally {
            connection.disconnect()
        }
    } catch (_: IOException) {
        null
    }

    private fun store(text: String) {
        try {
            val temporary = File(cache.path + ".tmp")
            temporary.writeText(text)
            temporary.renameTo(cache)
        } catch (_: IOException) {
            // Full disk: the next launch uses the bundled copy.
        }
    }

    private fun cached(): AppContent? = try {
        AppContent.decode(cache.readText())
    } catch (_: IOException) {
        null
    }

    private fun bundled(): AppContent =
        checkNotNull(AppContent.decode(assets.open("content.json").bufferedReader().use { it.readText() })) {
            "content.json is invalid, run ios/sync-content.sh"
        }
}

val LocalAppState = staticCompositionLocalOf<AppState> { error("No AppState") }
