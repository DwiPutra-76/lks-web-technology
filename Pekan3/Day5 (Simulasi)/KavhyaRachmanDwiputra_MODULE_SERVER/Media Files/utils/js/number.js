/**
 * Format Number
 *
 * Memformat angka menjadi string angka yang mudah dibaca.
 *
 * @example
 * formatNumber(1234567);
 * // -> "1.234.567" 
 */
export function formatNumber(
    value,
    {
        locale = "id-ID",
        minimumFractionDigits = 0,
        maximumFractionDigits = 0,
    } = {}
) {
    if (value === null || value === undefined || isNaN(value)) {
        return "-";
    }

    return new Intl.NumberFormat(locale, {
        minimumFractionDigits,
        maximumFractionDigits,
    }).format(value);
}