/**
 * Format Date Display
 *
 * Memformat string/date value menjadi format tanggal + waktu yang mudah dibaca.
 *
 * @example
 * formatDateDisplay("2026-07-20T18:00:00");
 * // -> "July 20, 2026, 6:00 PM" 
 */
export function formatDateDisplay(
    value,
    {
        locale = "id-ID",
        month = "long",
    } = {}
) {
    if (!value) return "-";

    const date = new Date(value);

    if (isNaN(date.getTime())) {
        return "-";
    }

    return new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month,
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(date);
}