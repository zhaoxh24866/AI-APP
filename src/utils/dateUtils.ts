import { Lunar } from 'lunar-javascript';

export const getNextLunarBirthday = () => {
  const now = new Date();
  const currentYear = now.getFullYear();
  
  // Create Lunar date for Jan 18 of current year
  // Lunar.fromYmd(lunarYear, lunarMonth, lunarDay)
  let lunarBirthday = Lunar.fromYmd(currentYear, 1, 18);
  let solarBirthday = lunarBirthday.getSolar();
  let birthdayDate = new Date(solarBirthday.getYear(), solarBirthday.getMonth() - 1, solarBirthday.getDay());

  // If birthday has passed this year, get next year's
  if (birthdayDate < now) {
    lunarBirthday = Lunar.fromYmd(currentYear + 1, 1, 18);
    solarBirthday = lunarBirthday.getSolar();
    birthdayDate = new Date(solarBirthday.getYear(), solarBirthday.getMonth() - 1, solarBirthday.getDay());
  }

  return {
    date: birthdayDate,
    lunarStr: '正月十八',
    solarStr: `${solarBirthday.getYear()}年${solarBirthday.getMonth()}月${solarBirthday.getDay()}日`
  };
};

export const isToday = (date: Date) => {
  const today = new Date();
  return date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();
};
