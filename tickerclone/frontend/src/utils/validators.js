// frontend/src/utils/validators.js

/**
 * Validate email format
 */
export function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validate password (min 8 chars, at least one number)
 */
export function isValidPassword(password) {
    return password.length >= 8 && /\d/.test(password);
}

/**
 * Validate NSE/BSE stock symbol
 */
export function isValidSymbol(symbol) {
    return /^[A-Z0-9&-]{1,20}$/.test(symbol);
}

/**
 * Validate quantity (positive integer)
 */
export function isValidQuantity(qty) {
    return Number.isInteger(Number(qty)) && Number(qty) > 0;
}

/**
 * Validate price (positive decimal)
 */
export function isValidPrice(price) {
    const n = Number(price);
    return !isNaN(n) && n > 0;
}

/**
 * Validate screener filter range (min <= max)
 */
export function isValidRange(min, max) {
    if (min === null && max === null) return true;
    if (min !== null && max !== null) return Number(min) <= Number(max);
    return true;
}

/**
 * Sanitize search query
 */
export function sanitizeQuery(q) {
    return q.trim().replace(/[^a-zA-Z0-9 &.-]/g, '').slice(0, 100);
}
