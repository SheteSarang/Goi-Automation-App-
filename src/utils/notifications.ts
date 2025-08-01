import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

export const initializeNotifications = async () => {
  if (!Device.isDevice) {
    console.log('Notifications only work on physical devices');
    return;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') {
    console.log('Failed to get notification permissions');
    return;
  }

  // Configure notifications
  await Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
};

export const scheduleNotification = async (
  id: string,
  japaneseWord: string,
  englishMeaning: string,
  time: string
) => {
  const [hours, minutes] = time.split(':');
  const scheduledTime = new Date();
  scheduledTime.setHours(parseInt(hours, 10));
  scheduledTime.setMinutes(parseInt(minutes, 10));
  scheduledTime.setSeconds(0);

  if (scheduledTime.getTime() < Date.now()) {
    scheduledTime.setDate(scheduledTime.getDate() + 1);
  }

  try {
    const existingNotifications = await Notifications.getAllScheduledNotificationsAsync();
    const existing = existingNotifications.find(n => n.identifier === id);
    if (existing) {
      await Notifications.cancelScheduledNotificationAsync(id);
    }

    await Notifications.scheduleNotificationAsync({
      identifier: id,
      content: {
        title: 'Japanese Word Reminder',
        body: `${japaneseWord} - ${englishMeaning}`,
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      },
      trigger: {
        type: 'calendar',
        hour: parseInt(hours, 10),
        minute: parseInt(minutes, 10),
        repeats: true,
      },
    });
  } catch (error) {
    console.error('Error scheduling notification:', error);
  }
};

export const cancelNotification = async (id: string) => {
  try {
    await Notifications.cancelScheduledNotificationAsync(id);
  } catch (error) {
    console.error('Error canceling notification:', error);
  }
};
