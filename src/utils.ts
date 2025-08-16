import type { ISODateString } from "./types/utils";

/**
 * @param timeString - Время в формате 00:00
 */
export const getTimeOfDay = (timeString: `${string}:${string}`) => {
  const [hours] = timeString.split(":").map(Number);

  if (hours >= 6 && hours < 12) return "Утро";
  if (hours >= 12 && hours < 18) return "День";
  if (hours >= 18 && hours < 24) return "Вечер";
  return "Ночь";
};

/**
 * @param dateString - Дата в формате '2025-08-21'
 * @param format - Формат вывода: 'long' (четверг), 'short' (чт), 'narrow' (Ч)
 * @param locale - Локаль (по умолчанию 'ru-RU')
 */
export function getDayOfWeek(
  dateString: ISODateString,
  format: "long" | "short" | "narrow" = "long",
  locale: string = "ru-RU"
): string {
  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    throw new Error("Invalid date format. Expected YYYY-MM-DD");
  }

  return new Intl.DateTimeFormat(locale, { weekday: format }).format(date);
}
