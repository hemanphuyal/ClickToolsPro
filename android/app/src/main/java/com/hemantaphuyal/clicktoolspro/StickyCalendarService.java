package com.hemantaphuyal.clicktoolspro;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;
import android.os.Build;
import android.os.IBinder;
import android.util.Log;
import androidx.core.app.NotificationCompat;
import java.util.Calendar;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class StickyCalendarService extends Service {

    private static final String TAG = "StickyCalendarService";
    private static final String CHANNEL_ID = "sticky_calendar_channel_v3";
    private static final int NOTIFICATION_ID = 1001;
    private static final String PREFS_NAME = "CalendarPrefs";
    private static final String KEY_STICKY_ENABLED = "sticky_enabled";
    public static final String ACTION_MIDNIGHT_UPDATE = "ACTION_MIDNIGHT_UPDATE";
    public static final String ACTION_SERVICE_RECOVER = "ACTION_SERVICE_RECOVER";

    @Override
    public void onCreate() {
        super.onCreate();
        createNotificationChannel();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        String title = "";
        String content = "";

        String action = intent != null ? intent.getAction() : null;
        boolean isMidnightTrigger = ACTION_MIDNIGHT_UPDATE.equals(action);
        boolean isRecoverTrigger = ACTION_SERVICE_RECOVER.equals(action);

        if (intent != null && intent.hasExtra("title") && !isMidnightTrigger && !isRecoverTrigger) {
            title = intent.getStringExtra("title");
            content = intent.getStringExtra("content");
            saveData(title, content);
        } else {
            BsDateConverter.BsDate todayBs = BsDateConverter.todayBs();

            if (todayBs != null) {
                title = todayBs.toTitle();
                content = BsDateConverter.getNepaliWeekday();
                saveData(title, content);
                Log.d(TAG, "Computed BS date natively: " + title);
            } else {
                String[] saved = loadSavedData();
                title = saved[0];
                content = saved[1];
                Log.w(TAG, "BS conversion failed, using saved data: " + title);
            }
        }

        if (title == null || title.isEmpty()) {
            title = "Click Calendar";
        }

        int dayNumber = extractDayFromTitle(title);
        String iconName = "ic_stat_day_" + dayNumber;
        int iconResourceId = getResources().getIdentifier(iconName, "drawable", getPackageName());

        if (iconResourceId == 0) {
            iconResourceId = R.mipmap.ic_launcher;
        }

        Bitmap largeIconBitmap = BitmapFactory.decodeResource(getResources(), iconResourceId);

        Intent notificationIntent = new Intent(this, MainActivity.class);
        notificationIntent.setData(Uri.parse("clicktoolspro://calendar"));
        notificationIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);

        PendingIntent pendingIntent = PendingIntent.getActivity(
                this, 0, notificationIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)
                .setSmallIcon(iconResourceId)
                .setLargeIcon(largeIconBitmap)
                .setContentTitle(title)
                .setContentText(content)
                .setContentIntent(pendingIntent)
                .setOngoing(true)
                .setSilent(true)
                .setOnlyAlertOnce(true)
                .setShowWhen(false)
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setCategory(NotificationCompat.CATEGORY_SERVICE)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE);

        if (Build.MANUFACTURER.equalsIgnoreCase("Xiaomi")) {
            builder.getExtras().putInt("miui.customized_icon", 1);
        }

        Notification notification = builder.build();

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            startForeground(NOTIFICATION_ID, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
        } else {
            startForeground(NOTIFICATION_ID, notification);
        }

        cancelRecoveryAlarm();
        scheduleMidnightUpdate();

        return START_STICKY;
    }

    private void saveData(String title, String content) {
        if (title != null && !title.isEmpty()) {
            SharedPreferences prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
            prefs.edit()
                .putString("last_title", title)
                .putString("last_content", content)
                .apply();
        }
    }

    private String[] loadSavedData() {
        SharedPreferences prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
        String title = prefs.getString("last_title", "Click Calendar");
        String content = prefs.getString("last_content", "Open app to sync");
        return new String[]{title, content};
    }

    private String getLocalWeekdayName() {
        Calendar cal = Calendar.getInstance();
        int dow = cal.get(Calendar.DAY_OF_WEEK);
        switch (dow) {
            case Calendar.SUNDAY: return "Sunday";
            case Calendar.MONDAY: return "Monday";
            case Calendar.TUESDAY: return "Tuesday";
            case Calendar.WEDNESDAY: return "Wednesday";
            case Calendar.THURSDAY: return "Thursday";
            case Calendar.FRIDAY: return "Friday";
            case Calendar.SATURDAY: return "Saturday";
            default: return "";
        }
    }

    private int extractDayFromTitle(String title) {
        if (title == null) return 1;
        try {
            Pattern p = Pattern.compile("(\\d+)(?!.*\\d)");
            Matcher m = p.matcher(title);
            if (m.find()) {
                int day = Integer.parseInt(m.group());
                if (day >= 1 && day <= 32) return day;
            }
        } catch (Exception e) { /* Ignore */ }
        return 1;
    }

    private void scheduleMidnightUpdate() {
        Intent intent = new Intent(this, StickyCalendarReceiver.class);
        intent.setAction(ACTION_MIDNIGHT_UPDATE);

        PendingIntent pendingIntent = PendingIntent.getBroadcast(
                this, 1, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        AlarmManager alarmManager = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
        if (alarmManager != null) {
            Calendar calendar = Calendar.getInstance();
            calendar.add(Calendar.DAY_OF_YEAR, 1);
            calendar.set(Calendar.HOUR_OF_DAY, 0);
            calendar.set(Calendar.MINUTE, 0);
            calendar.set(Calendar.SECOND, 15);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                alarmManager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, calendar.getTimeInMillis(), pendingIntent);
            } else {
                alarmManager.setExact(AlarmManager.RTC_WAKEUP, calendar.getTimeInMillis(), pendingIntent);
            }
        }
    }

    private boolean shouldAutoRecover() {
        SharedPreferences prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
        return prefs.getBoolean(KEY_STICKY_ENABLED, false);
    }

    private void scheduleRecoveryAlarm() {
        if (!shouldAutoRecover()) return;

        Intent intent = new Intent(this, StickyCalendarReceiver.class);
        intent.setAction(ACTION_SERVICE_RECOVER);

        PendingIntent pendingIntent = PendingIntent.getBroadcast(
                this, 2, intent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        AlarmManager alarmManager = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
        if (alarmManager != null) {
            long triggerAt = System.currentTimeMillis() + 5000L;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                alarmManager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAt, pendingIntent);
            } else {
                alarmManager.setExact(AlarmManager.RTC_WAKEUP, triggerAt, pendingIntent);
            }
            Log.d(TAG, "Recovery alarm scheduled in 5 seconds");
        }
    }

    private void cancelRecoveryAlarm() {
        Intent intent = new Intent(this, StickyCalendarReceiver.class);
        intent.setAction(ACTION_SERVICE_RECOVER);

        PendingIntent pendingIntent = PendingIntent.getBroadcast(
                this, 2, intent, PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE
        );

        if (pendingIntent != null) {
            AlarmManager alarmManager = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
            if (alarmManager != null) {
                alarmManager.cancel(pendingIntent);
            }
            pendingIntent.cancel();
        }
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager manager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (manager == null) return;

            NotificationChannel channel = new NotificationChannel(
                    CHANNEL_ID, "Click Calendar Status", NotificationManager.IMPORTANCE_HIGH
            );
            channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            channel.setShowBadge(false);
            channel.setSound(null, null);
            channel.enableVibration(false);
            manager.createNotificationChannel(channel);
        }
    }

    @Override
    public void onTaskRemoved(Intent rootIntent) {
        super.onTaskRemoved(rootIntent);
        scheduleRecoveryAlarm();
    }

    @Override
    public void onDestroy() {
        scheduleRecoveryAlarm();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) { return null; }
}

