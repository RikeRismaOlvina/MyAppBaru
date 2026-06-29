// utils/errorTracking.js
// Utility untuk mencatat error (monitoring)
// Versi sederhana tanpa Sentry — pakai console.log dulu
// Nanti tinggal ganti dengan Sentry.Native.captureException()

// Catat error
export function logError(error, context = {}) {
  console.error('[ERROR]', error?.message || error);
  console.error('[CONTEXT]', JSON.stringify(context));
  // Untuk production, ganti dengan:
  // Sentry.Native.captureException(error, { extra: context });
}

// Catat event / aktivitas
export function logEvent(message, data = {}) {
  console.log('[EVENT]', message, data);
  // Sentry.Native.captureMessage(message);
}

// Catat jejak aktivitas user (breadcrumb)
export function addBreadcrumb(category, message) {
  console.log(`[BREADCRUMB] [${category}] ${message}`);
  // Sentry.Native.addBreadcrumb({ category, message });
}

// Set info user setelah login
export function setUserContext(user) {
  console.log('[USER] Set context:', user?.email);
  // Sentry.Native.setUser({ id: user.id, email: user.email });
}

// Hapus info user saat logout
export function clearUserContext() {
  console.log('[USER] Context cleared.');
  // Sentry.Native.setUser(null);
}
