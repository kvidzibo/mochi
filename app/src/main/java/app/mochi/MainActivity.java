package app.mochi;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.*;

import java.io.IOException;
import java.util.Locale;
import java.util.Collections;

/** A single, offline origin. No network permission, general URL handler or external scripts. */
public final class MainActivity extends Activity {
    private static final String ORIGIN = "https://mochi.invalid/";
    private static final int PHOTO = 91, MIC = 92;
    private WebView game;
    private TextToSpeech tts;
    private volatile Voice english, spanish;
    private boolean ready, active;
    private Runnable pending;
    private ValueCallback<Uri[]> photo;
    private PermissionRequest microphone;
    private final Runnable restoreFullscreen = this::hideSystemBars;

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        game = new WebView(this);
        game.setBackgroundColor(Color.rgb(188, 228, 213));
        WebSettings settings = game.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setDomStorageEnabled(true);
        settings.setJavaScriptEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        game.setLongClickable(false);
        game.setOnLongClickListener(v -> true);
        game.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest request) {
                return true; // The game never needs to navigate, even to another local page.
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest request) {
                String url = request.getUrl().toString();
                if (url.startsWith(ORIGIN)) {
                    String name = url.substring(ORIGIN.length());
                    String ext = name.substring(name.lastIndexOf('.') + 1);
                    String mime = switch (ext) {
                        case "html" -> "text/html";
                        case "css" -> "text/css";
                        case "js" -> "application/javascript";
                        case "ttf" -> "font/ttf";
                        default -> null;
                    };
                    if (mime != null && name.matches("[a-zA-Z0-9_-]+\\.[a-z]+")) {
                        try {
                            return new WebResourceResponse(mime, "UTF-8", 200, "OK",
                                Collections.singletonMap("Cache-Control", "no-store"), getAssets().open(name));
                        } catch (IOException ignored) { /* Return a local 404. */ }
                    }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not found", null, null);
            }
        });
        WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        game.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (photo != null) photo.onReceiveValue(null);
                photo = callback;
                Intent pick = new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("image/*")
                    .addCategory(Intent.CATEGORY_OPENABLE).putExtra(Intent.EXTRA_LOCAL_ONLY, true);
                try { startActivityForResult(pick, PHOTO); }
                catch (android.content.ActivityNotFoundException e) { finishPhoto(null); }
                return true;
            }
            @Override public void onPermissionRequest(PermissionRequest request) {
                Uri origin = request.getOrigin();
                if (!"https".equals(origin.getScheme()) || !"mochi.invalid".equals(origin.getAuthority()) ||
                    microphone != null ||
                    request.getResources().length != 1 ||
                    !PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(request.getResources()[0])) {
                    request.deny();
                    return;
                }
                microphone = request;
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                    finishMic(true);
                } else requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, MIC);
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest request) {
                if (request == microphone) microphone = null;
            }
        });
        game.addJavascriptInterface(new Narrator(), "MochiVoice");
        setContentView(game);
        watchSystemBars();
        tts = new TextToSpeech(this, status -> {
            if (tts == null) return;
            if (status == TextToSpeech.SUCCESS) {
                english = offlineVoice(Locale.US);
                spanish = offlineVoice(new Locale("es", "ES"));
                tts.setSpeechRate(0.85f);
            }
            ready = true;
            if (pending != null) pending.run();
            pending = null;
        });
        game.loadUrl(ORIGIN + "index.html");
    }

    private void finishMic(boolean granted) {
        if (microphone == null) return;
        if (granted) microphone.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
        else microphone.deny();
        microphone = null;
    }

    @Override public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(code, permissions, results);
        if (code == MIC) finishMic(results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED);
    }

    private void finishPhoto(Uri uri) {
        if (photo != null) photo.onReceiveValue(uri == null ? null : new Uri[]{uri});
        photo = null;
    }

    @Override protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code == PHOTO) {
            Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
            finishPhoto(uri != null && "content".equals(uri.getScheme()) ? uri : null);
        }
    }

    private Voice offlineVoice(Locale locale) {
        Voice best = null;
        var voices = tts.getVoices();
        if (voices == null) return null;
        for (Voice v : voices) {
            if (v.isNetworkConnectionRequired() || !v.getLocale().getLanguage().equals(locale.getLanguage()) ||
                (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED))) continue;
            if (best == null || (v.getLocale().equals(locale) && !best.getLocale().equals(locale)) ||
                (v.getLocale().equals(best.getLocale()) && v.getQuality() > best.getQuality())) best = v;
        }
        return best;
    }

    private void speak(String text, boolean es, float volume) {
        if (!active || tts == null) return;
        if (!ready) { pending = () -> speak(text, es, volume); return; }
        Voice voice = es ? spanish : english;
        if (voice != null && tts.setVoice(voice) == TextToSpeech.SUCCESS) {
            Bundle parameters = new Bundle();
            parameters.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, Math.max(0f, Math.min(1f, volume)));
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, parameters, "mochi");
        }
    }

    public final class Narrator {
        @JavascriptInterface public void say(String text, boolean es, float volume) {
            if (text != null && text.length() < 500 && Float.isFinite(volume)) {
                runOnUiThread(() -> speak(text, es, volume));
            }
        }
        @JavascriptInterface public void tap() {
            runOnUiThread(() -> {
                if (active && game.hasWindowFocus()) game.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK);
            });
        }
        @JavascriptInterface public boolean available(boolean es) { return es ? spanish != null : english != null; }
        @JavascriptInterface public void stop() { runOnUiThread(MainActivity.this::silence); }
    }

    private void silence() {
        pending = null;
        if (tts != null) tts.stop();
    }

    private void watchSystemBars() {
        View decor = getWindow().getDecorView();
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            decor.setOnApplyWindowInsetsListener((view, insets) -> {
                boolean visible = insets.isVisible(WindowInsets.Type.statusBars()) ||
                    insets.isVisible(WindowInsets.Type.navigationBars());
                restoreAfterReveal(visible && !insets.isVisible(WindowInsets.Type.ime()));
                return view.onApplyWindowInsets(insets);
            });
        } else {
            int bars = View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION;
            decor.setOnSystemUiVisibilityChangeListener(flags -> restoreAfterReveal((flags & bars) != bars));
        }
    }

    // Bars can stay visible without a focus change. Allow time to use them before restoring play.
    private void restoreAfterReveal(boolean visible) {
        game.removeCallbacks(restoreFullscreen);
        if (visible && active && hasWindowFocus()) game.postDelayed(restoreFullscreen, 2500);
    }

    private void hideSystemBars() {
        if (!active || !hasWindowFocus()) return;
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController controller = getWindow().getInsetsController();
            controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            controller.hide(WindowInsets.Type.systemBars());
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN |
                View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE |
                View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        }
    }

    @Override public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (focused) hideSystemBars();
    }

    @Override protected void onPause() {
        active = false;
        game.removeCallbacks(restoreFullscreen);
        silence();
        game.evaluateJavascript("window.mochiPause?.()", null);
        game.onPause();
        super.onPause();
    }
    @Override protected void onResume() {
        super.onResume();
        active = true;
        hideSystemBars();
        game.onResume();
        game.evaluateJavascript("window.mochiResume?.()", null);
    }
    @Override public void onBackPressed() {
        game.evaluateJavascript("window.mochiBack?.()", result -> {
            if (!"true".equals(result)) finish();
        });
    }
    @Override protected void onDestroy() {
        finishPhoto(null);
        finishMic(false);
        if (tts != null) tts.shutdown();
        tts = null;
        game.destroy();
        super.onDestroy();
    }
}
