package com.apexrush.game;

import android.app.Activity;
import android.content.Context;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.Vibrator;
import android.view.Display;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.TreeSet;

/** Full-screen host for the game, which lives in assets/www. */
public class MainActivity extends Activity {
    private static final String HOST = "apexrush.app";
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        Window window = getWindow();
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams lp = window.getAttributes();
            try {
                // LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES (1): draw beside the notch.
                WindowManager.LayoutParams.class.getField("layoutInDisplayCutoutMode").setInt(lp, 1);
                window.setAttributes(lp);
            } catch (ReflectiveOperationException ignored) {
                // Older phone: nothing to do.
            }
        }

        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(18, 13, 44));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebViewClient(new AssetClient());
        setContentView(web);
        immersive();
        web.loadUrl("https://" + HOST + "/index.html");
    }

    /** Serves the files in assets/www as a normal https site, so textures and models load. */
    private class AssetClient extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            if (!HOST.equals(request.getUrl().getHost())) return missing();
            String path = request.getUrl().getPath();
            try {
                return new WebResourceResponse(mime(path), "utf-8", getAssets().open("www" + path));
            } catch (IOException e) {
                return missing();
            }
        }

        // Android 7+ calls this version.
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return !HOST.equals(request.getUrl().getHost());
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            sendCutout();
        }
    }

    private static WebResourceResponse missing() {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".jpg")) return "image/jpeg";
        if (p.endsWith(".glb")) return "model/gltf-binary";
        return "application/octet-stream";
    }

    /** Tells the page how wide the notch is, so buttons stay clear of it. */
    private void sendCutout() {
        if (Build.VERSION.SDK_INT < 28) return;
        WindowInsets insets = getWindow().getDecorView().getRootWindowInsets();
        if (insets == null) return;
        try {
            Object cut = WindowInsets.class.getMethod("getDisplayCutout").invoke(insets);
            if (cut == null) return;
            float d = getResources().getDisplayMetrics().density;
            int left = (Integer) cut.getClass().getMethod("getSafeInsetLeft").invoke(cut);
            int right = (Integer) cut.getClass().getMethod("getSafeInsetRight").invoke(cut);
            run("document.documentElement.style.setProperty('--cl','" + (left / d) + "px');"
                    + "document.documentElement.style.setProperty('--cr','" + (right / d) + "px')");
        } catch (ReflectiveOperationException ignored) {
            // No notch information on this phone.
        }
    }

    private void immersive() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    private void run(String js) {
        if (web != null) web.evaluateJavascript(js, null);
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) {
            immersive();
            sendCutout();
        }
    }

    @Override
    protected void onPause() {
        run("window.onAppPause && window.onAppPause()");
        web.onPause();
        ReminderReceiver.opened(this);
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        ReminderReceiver.opened(this);
        web.onResume();
        immersive();
        run("window.onAppResume && window.onAppResume()");
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        web = null;
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.onAndroidBack ? window.onAndroidBack() : false", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String handled) {
                if (!"true".equals(handled)) moveTaskToBack(true);
            }
        });
    }

    private void askForNotifications() {
        String permission = "android.permission.POST_NOTIFICATIONS";
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(permission) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[] {permission}, 1);
        }
    }

    private boolean welcomed;

    private boolean mayNotify() {
        return Build.VERSION.SDK_INT < 33
                || checkSelfPermission("android.permission.POST_NOTIFICATIONS") == PackageManager.PERMISSION_GRANTED;
    }

    /** One greeting each time the game is opened. */
    private void welcome() {
        if (welcomed || !mayNotify()) return;
        welcomed = true;
        ReminderReceiver.welcome(this);
    }

    @Override
    public void onRequestPermissionsResult(int request, String[] permissions, int[] results) {
        if (request == 1 && results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) welcome();
    }

    /** Functions the game can call as window.Android.* */
    private class Bridge {
        @JavascriptInterface
        public String getRefreshRates() {
            Display display = getWindowManager().getDefaultDisplay();
            Display.Mode now = display.getMode();
            TreeSet<Integer> rates = new TreeSet<Integer>();
            for (Display.Mode m : display.getSupportedModes()) {
                if (m.getPhysicalWidth() == now.getPhysicalWidth()) rates.add(Math.round(m.getRefreshRate()));
            }
            return rates.toString();
        }

        @JavascriptInterface
        public void setRefreshRate(final int hz) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Display display = getWindowManager().getDefaultDisplay();
                    Display.Mode now = display.getMode();
                    Display.Mode best = now;
                    for (Display.Mode m : display.getSupportedModes()) {
                        if (m.getPhysicalWidth() == now.getPhysicalWidth()
                                && Math.abs(m.getRefreshRate() - hz) < Math.abs(best.getRefreshRate() - hz)) {
                            best = m;
                        }
                    }
                    WindowManager.LayoutParams lp = getWindow().getAttributes();
                    lp.preferredDisplayModeId = best.getModeId();
                    getWindow().setAttributes(lp);
                }
            });
        }

        @JavascriptInterface
        public void vibrate(int ms) {
            Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            if (v == null || ms <= 0) return;
            v.vibrate(ms);
        }

        @JavascriptInterface
        public void setReminders(final boolean on) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    ReminderReceiver.schedule(MainActivity.this, on);
                    if (on) {
                        askForNotifications();
                        welcome();
                    }
                }
            });
        }

        @JavascriptInterface
        public void notify(final String title, final String text) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    askForNotifications();
                    ReminderReceiver.show(MainActivity.this, title, text, 1);
                }
            });
        }

        @JavascriptInterface
        public void exit() {
            finish();
        }
    }
}
