import { AgeStats } from '../types';

export function getZodiac(date: Date): { sign: string; icon: string } {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    return { sign: 'Aries', icon: '♈' };
  } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    return { sign: 'Taurus', icon: '♉' };
  } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
    return { sign: 'Gemini', icon: '♊' };
  } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
    return { sign: 'Cancer', icon: '♋' };
  } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    return { sign: 'Leo', icon: '♌' };
  } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    return { sign: 'Virgo', icon: '♍' };
  } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
    return { sign: 'Libra', icon: '♎' };
  } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
    return { sign: 'Scorpio', icon: '♏' };
  } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
    return { sign: 'Sagittarius', icon: '♐' };
  } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    return { sign: 'Capricorn', icon: '♑' };
  } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    return { sign: 'Aquarius', icon: '♒' };
  } else {
    return { sign: 'Pisces', icon: '♓' };
  }
}

export function calculateAge(birthDateInput: string): AgeStats {
  const birthDate = new Date(birthDateInput);
  const today = new Date();

  // Reset hours to compare dates cleanly
  const birthReset = new Date(birthDate.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  const todayReset = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  if (birthReset > todayReset) {
    throw new Error('Date of birth cannot be in the future.');
  }

  // 1. Exact age in years, months, days
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    // Subtract 1 month
    months--;
    // Get number of days in the previous month of today's date
    const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += previousMonth.getDate();
  }

  if (months < 0) {
    // Subtract 1 year
    years--;
    months += 12;
  }

  // 2. Absolute total stats lived
  const diffTime = today.getTime() - birthDate.getTime();
  const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  // Rough month calculation: (years * 12) + months
  const totalMonths = (years * 12) + months;
  const totalHours = Math.floor(diffTime / (1000 * 60 * 60));

  // 3. Birth weekday
  const weekdays = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  const birthWeekday = weekdays[birthDate.getDay()];

  // 4. Zodiac sign
  const { sign: zodiacSign, icon: zodiacIcon } = getZodiac(birthDate);

  // 5. Days to next birthday
  // Find current year birthday
  const currentYearBday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  let nextBirthdayDate = currentYearBday;

  // If birthday has passed this year, the next is next year
  if (currentYearBday.getTime() < todayReset.getTime()) {
    nextBirthdayDate = new Date(today.getFullYear() + 1, birthDate.getMonth(), birthDate.getDate());
  }

  const diffToBday = nextBirthdayDate.getTime() - todayReset.getTime();
  const daysToBirthday = Math.max(0, Math.ceil(diffToBday / (1000 * 60 * 60 * 24)));

  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  const birthDateString = birthDate.toLocaleDateString('en-US', options);

  return {
    years,
    months,
    days,
    totalMonths,
    totalWeeks,
    totalDays,
    totalHours,
    birthWeekday,
    zodiacSign,
    zodiacIcon,
    daysToBirthday,
    birthDateString,
    nextBirthdayDate: nextBirthdayDate.toLocaleDateString('en-US', options)
  };
}
