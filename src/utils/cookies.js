export const COOKIE_CONSENT_KEY = 'cookieConsent';

export const setCookieConsent = (value) => {
  localStorage.setItem(COOKIE_CONSENT_KEY, value);
};

export const getCookieConsent = () => {
  return localStorage.getItem(COOKIE_CONSENT_KEY);
};

export const hasCookieConsent = () => {
  return getCookieConsent() !== null;
};

export const acceptCookies = () => {
  setCookieConsent('accepted');
};

export const declineCookies = () => {
  setCookieConsent('declined');
};

export const clearCookieConsent = () => {
  localStorage.removeItem(COOKIE_CONSENT_KEY);
};
