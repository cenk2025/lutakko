package fi.voon.lutakko

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

/** VOON IQ tokens: neutral canvas plus one accent. Same values as the iPhone app. */
@Immutable
data class Palette(
    val canvas: Color,
    val surface: Color,
    val text: Color,
    val textSecondary: Color,
    val accent: Color,
    val isDark: Boolean,
)

private val light = Palette(
    Color(0xFFF5F5F7), Color.White, Color(0xFF1D1D1F), Color(0xFF6E6E73), Color(0xFFD81B47), false,
)
private val dark = Palette(
    Color.Black, Color(0xFF1D1D1F), Color(0xFFF5F5F7), Color(0xFFA1A1A6), Color(0xFFFF5A7F), true,
)

private val LocalPalette = staticCompositionLocalOf { light }

object Theme {
    val colors @Composable get() = LocalPalette.current

    /** Anything with small white text on it (at least 4.6:1). */
    val buttonGradient = Brush.horizontalGradient(listOf(Color(0xFFE5192B), Color(0xFFD92A63)))
    val margin = 20.dp
    val radius = 28.dp
}

/** Roboto is the brand's system fallback for Inter. Sizes are in sp, so the phone's text size applies. */
object Type {
    val hero = TextStyle(fontSize = 60.sp, lineHeight = 62.sp, fontWeight = FontWeight.SemiBold, letterSpacing = (-0.035).em)
    val largeTitle = TextStyle(fontSize = 34.sp, lineHeight = 38.sp, fontWeight = FontWeight.SemiBold, letterSpacing = (-0.03).em)
    val title = TextStyle(fontSize = 28.sp, lineHeight = 32.sp, fontWeight = FontWeight.SemiBold, letterSpacing = (-0.022).em)
    val cardTitle = TextStyle(fontSize = 20.sp, lineHeight = 25.sp, fontWeight = FontWeight.SemiBold, letterSpacing = (-0.015).em)
    val lead = TextStyle(fontSize = 20.sp, lineHeight = 27.sp)
    val body = TextStyle(fontSize = 17.sp, lineHeight = 25.sp)
    val headline = TextStyle(fontSize = 17.sp, lineHeight = 23.sp, fontWeight = FontWeight.SemiBold)
    val caption = TextStyle(fontSize = 15.sp, lineHeight = 21.sp)
    val captionStrong = caption.copy(fontWeight = FontWeight.SemiBold)
}

@Composable
fun LutakkoTheme(content: @Composable () -> Unit) {
    val palette = if (isSystemInDarkTheme()) dark else light
    val scheme = if (palette.isDark) darkColorScheme() else lightColorScheme()
    MaterialTheme(
        colorScheme = scheme.copy(
            primary = palette.accent,
            background = palette.canvas,
            onBackground = palette.text,
            surface = palette.surface,
            onSurface = palette.text,
            onSurfaceVariant = palette.textSecondary,
        ),
    ) {
        CompositionLocalProvider(LocalPalette provides palette, content = content)
    }
}
