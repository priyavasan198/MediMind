import * as Notifications from 'expo-notifications';

export async function scheduleMedicationNotification(
  name: string,
  timeStr: string
) {
  try {
    const permission = await Notifications.getPermissionsAsync();

    if (permission.status !== 'granted') {
      console.log('No notification permission');
      return;
    }

    const [hourMin, meridian] = timeStr.split(' ');
    let [hour, minute] = hourMin.split(':').map(Number);

    if (meridian === 'PM' && hour !== 12) hour += 12;
    if (meridian === 'AM' && hour === 12) hour = 0;

    const now = new Date();
    const target = new Date();

    target.setHours(hour);
    target.setMinutes(minute);
    target.setSeconds(0);

    // if past → next day
    if (target <= now) {
      target.setDate(target.getDate() + 1);
    }

    const seconds = Math.floor((target.getTime() - now.getTime()) / 1000);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: '💊 MediMind Reminder',
        body: `Time to take ${name}`,
      },
      trigger: {
  type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
  seconds: seconds > 0 ? seconds : 5,
  repeats: false,
},
    });
  } catch (error) {
    console.log('Schedule failed:', error);
  }
}