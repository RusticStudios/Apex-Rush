package com.apexrush.game;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import java.util.Calendar;

/** Plans and posts the game's notifications: a welcome, three times of day, and a "come back". */
public class ReminderReceiver extends BroadcastReceiver {
    private static final String CHANNEL = "apexrush";
    private static final String PREFS = "notes";
    private static final int[][] TIMES = {{10, 0}, {16, 0}, {20, 30}};
    private static final int COMEBACK = 3;

    private static final String[][][] MESSAGES = {
        {{"Good morning, racer", "A fresh track and a full nitro tank are waiting."},
         {"Morning drive?", "Collect your daily coins before the first corner."},
         {"Engines are warm", "One quick story event before the day starts?"}},
        {{"Pit stop time", "Take a break and beat your best lap."},
         {"Your rival is practising", "Show them who owns the racing line."},
         {"New challenge", "Drift, knockout or time trial: pick one."}},
        {{"Night League is open", "City lights, wet roads, one winner."},
         {"Daily reward waiting", "Keep your streak alive and collect coins."},
         {"One more race?", "Your garage misses you."}},
        {{"It has been a while", "Your car is polished and ready. Come back and race!"}},
    };

    @Override
    public void onReceive(Context context, Intent intent) {
        SharedPreferences prefs = prefs(context);
        if (!prefs.getBoolean("on", true)) return;
        String action = intent.getAction();
        if (Intent.ACTION_BOOT_COMPLETED.equals(action)) {
            schedule(context, true);
            return;
        }
        int slot = intent.getIntExtra("slot", 0);
        // Nobody needs a reminder right after playing.
        if (System.currentTimeMillis() - prefs.getLong("opened", 0) < 2 * AlarmManager.INTERVAL_HOUR) return;
        int turn = prefs.getInt("turn", 0);
        prefs.edit().putInt("turn", turn + 1).apply();
        String[] m = MESSAGES[slot][turn % MESSAGES[slot].length];
        show(context, m[0], m[1], 10 + slot);
    }

    private static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static void opened(Context context) {
        prefs(context).edit().putLong("opened", System.currentTimeMillis()).apply();
    }

    static void welcome(Context context) {
        show(context, "Welcome to Apex Rush", "Your car is ready on the grid. Have a great race!", 2);
    }

    /** Sets (or removes) every planned reminder. */
    static void schedule(Context context, boolean on) {
        prefs(context).edit().putBoolean("on", on).apply();
        AlarmManager alarms = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        for (int slot = 0; slot <= COMEBACK; slot++) {
            Intent intent = new Intent(context, ReminderReceiver.class).putExtra("slot", slot);
            PendingIntent pi = PendingIntent.getBroadcast(context, 20 + slot, intent,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            alarms.cancel(pi);
            if (!on) continue;
            if (slot == COMEBACK) {
                alarms.set(AlarmManager.RTC_WAKEUP, System.currentTimeMillis() + 3 * AlarmManager.INTERVAL_DAY, pi);
                continue;
            }
            Calendar when = Calendar.getInstance();
            when.set(Calendar.HOUR_OF_DAY, TIMES[slot][0]);
            when.set(Calendar.MINUTE, TIMES[slot][1]);
            when.set(Calendar.SECOND, 0);
            if (when.getTimeInMillis() <= System.currentTimeMillis()) when.add(Calendar.DAY_OF_MONTH, 1);
            alarms.setInexactRepeating(AlarmManager.RTC_WAKEUP, when.getTimeInMillis(), AlarmManager.INTERVAL_DAY, pi);
        }
    }

    static void show(Context context, String title, String text, int id) {
        NotificationManager manager = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        Notification.Builder builder = new Notification.Builder(context);
        if (Build.VERSION.SDK_INT >= 26) {
            // Android 8+ needs a channel. Reached by reflection so older build tools can compile this too.
            try {
                Class<?> type = Class.forName("android.app.NotificationChannel");
                Object channel = type.getConstructor(String.class, CharSequence.class, int.class)
                        .newInstance(CHANNEL, "Game reminders", 3);
                NotificationManager.class.getMethod("createNotificationChannel", type).invoke(manager, channel);
                Notification.Builder.class.getMethod("setChannelId", String.class).invoke(builder, CHANNEL);
            } catch (ReflectiveOperationException ignored) {
                return;
            }
        }
        PendingIntent open = PendingIntent.getActivity(context, 0, new Intent(context, MainActivity.class),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        builder.setSmallIcon(R.drawable.ic_note).setContentTitle(title).setContentText(text)
                .setContentIntent(open).setAutoCancel(true);
        manager.notify(id, builder.build());
    }
}
