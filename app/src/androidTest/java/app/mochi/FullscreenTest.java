package app.mochi;

import android.app.Activity;
import android.app.Instrumentation;
import android.content.Intent;
import android.os.SystemClock;
import android.view.WindowInsets;
import androidx.test.filters.SdkSuppress;
import androidx.test.platform.app.InstrumentationRegistry;
import org.junit.Test;

import static org.junit.Assert.fail;

@SdkSuppress(minSdkVersion = 30)
public class FullscreenTest {
    private final Instrumentation device = InstrumentationRegistry.getInstrumentation();

    @Test public void recoversWithoutLosingFocus() {
        Activity game = device.startActivitySync(new Intent(device.getTargetContext(), MainActivity.class)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        try {
            int status = WindowInsets.Type.statusBars(), navigation = WindowInsets.Type.navigationBars();
            awaitBars(game, 0);
            // Unlike a swipe, show() leaves the bar visible until the game hides it.
            for (int bars : new int[]{status, navigation, status | navigation}) {
                device.runOnMainSync(() -> game.getWindow().getInsetsController().show(bars));
                awaitBars(game, bars);
                awaitBars(game, 0);
            }
        } finally {
            device.runOnMainSync(game::finish);
        }
    }

    private void awaitBars(Activity game, int expected) {
        long deadline = SystemClock.uptimeMillis() + 5000;
        int[] visible = {-1};
        do {
            device.runOnMainSync(() -> {
                if (!game.hasWindowFocus()) {
                    visible[0] = -1;
                    return;
                }
                WindowInsets insets = game.getWindow().getDecorView().getRootWindowInsets();
                int status = WindowInsets.Type.statusBars(), navigation = WindowInsets.Type.navigationBars();
                visible[0] = (insets.isVisible(status) ? status : 0) | (insets.isVisible(navigation) ? navigation : 0);
            });
            if (visible[0] == expected) return;
            SystemClock.sleep(100);
        } while (SystemClock.uptimeMillis() < deadline);
        fail("Expected visible bars " + expected + ", got " + visible[0]);
    }
}
