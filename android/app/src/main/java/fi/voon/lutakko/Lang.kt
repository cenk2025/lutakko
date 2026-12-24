package fi.voon.lutakko

import androidx.compose.runtime.staticCompositionLocalOf
import kotlinx.serialization.Serializable

/** App language. Finnish first, English as the second one. */
enum class Lang(val label: String) {
    Fi("Suomi"),
    En("English");

    /** `lang("Etusivu", "Home")` */
    operator fun invoke(fi: String, en: String) = if (this == Fi) fi else en
    operator fun invoke(text: LocalizedText) = this(text.fi, text.en)
}

@Serializable
data class LocalizedText(val fi: String, val en: String)

val LocalLang = staticCompositionLocalOf { Lang.Fi }
