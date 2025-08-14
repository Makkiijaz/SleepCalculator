/*
 * Sleep Calculator JavaScript
 *
 * Provides functionality to calculate recommended bedtimes or wake‑up times
 * based on the user’s chosen wake‑up time or the current time. The calculator
 * assumes the average person takes around 15 minutes to fall asleep and that
 * each sleep cycle lasts 90 minutes【733696026208256†L57-L59】【312996293763568†L74-L76】. The script populates the
 * hour and minute drop‑downs, handles button clicks, formats times and
 * dynamically updates the result section.
 */

document.addEventListener('DOMContentLoaded', () => {
  const wakeHourSelect = document.getElementById('wake-hour');
  const wakeMinuteSelect = document.getElementById('wake-minute');
  const meridiemSelect = document.getElementById('wake-meridiem');

  // Populate hour options (1 through 12)
  for (let h = 1; h <= 12; h++) {
    const option = document.createElement('option');
    option.value = h;
    option.textContent = h;
    // Set a sensible default of 6 AM for usability
    if (h === 6) option.selected = true;
    wakeHourSelect.appendChild(option);
  }

  // Populate minute options (00 through 59)
  for (let m = 0; m < 60; m++) {
    const option = document.createElement('option');
    option.value = m;
    option.textContent = m.toString().padStart(2, '0');
    // Default to 30 minutes past the hour
    if (m === 30) option.selected = true;
    wakeMinuteSelect.appendChild(option);
  }

  // Event handler for calculating bedtimes
  document
    .getElementById('calculate-bedtime')
    .addEventListener('click', () => {
      const hour = parseInt(wakeHourSelect.value, 10);
      const minute = parseInt(wakeMinuteSelect.value, 10);
      const meridiem = meridiemSelect.value;

      // Convert to 24‑hour time
      let hour24 = hour % 12;
      if (meridiem === 'PM') {
        hour24 += 12;
      }

      // Build a date for the target wake‑up time on the current day
      const now = new Date();
      let wakeDate = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        hour24,
        minute,
        0,
        0
      );

      // If the wake‑up time has already passed today, assume it's for tomorrow
      if (wakeDate < now) {
        wakeDate.setDate(wakeDate.getDate() + 1);
      }

      // Calculate bedtimes for six through one complete cycles (including the 15‑minute sleep latency)
      const bedtimes = [];
      for (let cycles = 6; cycles >= 1; cycles--) {
        const minutesToSubtract = 15 + cycles * 90;
        const bedtime = new Date(wakeDate.getTime() - minutesToSubtract * 60 * 1000);
        bedtimes.push(bedtime);
      }

      const description = `The average person needs about 15 minutes to fall asleep. To wake up refreshed at ${formatTime(
        wakeDate
      )}, you should go to sleep at one of the following times:`;
      showResults(bedtimes, 'Bedtime', description);
    });

  // Event handler for calculating wake‑up times
  document
    .getElementById('calculate-wake')
    .addEventListener('click', () => {
      const now = new Date();
      // Add 15 minutes for sleep latency
      const sleepStart = new Date(now.getTime() + 15 * 60 * 1000);
      const wakeTimes = [];
      // Compute six wake‑up times for one through six cycles
      for (let cycles = 1; cycles <= 6; cycles++) {
        const wakeTime = new Date(sleepStart.getTime() + cycles * 90 * 60 * 1000);
        wakeTimes.push(wakeTime);
      }
      const description =
        'The average person needs about 15 minutes to fall asleep. If you go to sleep right now, you should try to wake up at one of the following times:';
      showResults(wakeTimes, 'Wake‑up time', description);
    });

  // Display the results in the result section
  function showResults(timeArray, title, description) {
    const resultSection = document.getElementById('result-section');
    const calculators = document.querySelectorAll('.calculator');
    // Hide the calculators
    calculators.forEach((el) => el.classList.add('hidden'));
    // Set title and description
    document.getElementById('result-title').textContent = title;
    document.getElementById('result-description').textContent = description;
    const list = document.getElementById('result-times');
    list.innerHTML = '';
    // Create list items for each calculated time
    timeArray.forEach((time, index) => {
      const li = document.createElement('li');
      li.className = 'time-item';
      li.textContent = formatTime(time);
      // Mark the first two times as suggested (longer sleep) for better rest
      if (index < 2) {
        const badge = document.createElement('span');
        badge.className = 'suggested';
        badge.textContent = 'Suggested';
        li.appendChild(badge);
      }
      list.appendChild(li);
    });
    resultSection.classList.remove('hidden');
  }

  // Format a Date object into a 12‑hour string with AM/PM
  function formatTime(dateObj) {
    let hours = dateObj.getHours();
    let minutes = dateObj.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // convert 0 to 12
    const minutesStr = minutes.toString().padStart(2, '0');
    return `${hours}:${minutesStr} ${ampm}`;
  }

  // Back button handler resets the view
  document.getElementById('back-button').addEventListener('click', () => {
    document.getElementById('result-section').classList.add('hidden');
    document.querySelectorAll('.calculator').forEach((el) => el.classList.remove('hidden'));
  });
});