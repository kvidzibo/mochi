package app.mochi;

import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.Locale;
import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

public class VoiceTest {
    private Voice voice(String id, Locale locale, int quality, boolean network, String... features) {
        return new Voice(id, locale, quality, Voice.LATENCY_NORMAL, network,
            new HashSet<>(Arrays.asList(features)));
    }

    @Test public void onlyOffersInstalledOfflineVoicesInTheRequestedLanguage() {
        Voice cloud = voice("cloud", Locale.US, Voice.QUALITY_VERY_HIGH, true);
        Voice missing = voice("missing", Locale.US, Voice.QUALITY_HIGH, false,
            TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED);
        Voice other = voice("other", Locale.FRANCE, Voice.QUALITY_HIGH, false);
        Voice local = voice("local", Locale.UK, Voice.QUALITY_NORMAL, false);
        var voices = new HashSet<>(Arrays.asList(cloud, missing, other, local));
        assertEquals(Collections.singletonList(local), MainActivity.offlineVoices(voices, Locale.US, cloud));
        assertTrue(MainActivity.offlineVoices(null, Locale.US, null).isEmpty());
    }

    @Test public void automaticPrefersLocaleThenQualityThenDeviceDefaultWithStableTies() {
        Voice uk = voice("uk", Locale.UK, Voice.QUALITY_VERY_HIGH, false);
        Voice low = voice("low", Locale.US, Voice.QUALITY_LOW, false);
        Voice a = voice("a", Locale.US, Voice.QUALITY_HIGH, false);
        Voice b = voice("b", Locale.US, Voice.QUALITY_HIGH, false);
        Voice preferred = voice("preferred", Locale.US, Voice.QUALITY_HIGH, false);
        var voices = new HashSet<>(Arrays.asList(uk, low, b, preferred, a));
        assertEquals(Arrays.asList(preferred, a, b, low, uk),
            MainActivity.offlineVoices(voices, Locale.US, preferred));
    }
}
