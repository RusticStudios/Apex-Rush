// Bridge to the Android app (window.Android). Every call is safe in a normal browser.
const A = window.Android;
export const native = {
  isApp: !!A,
  refreshRates() { try { return JSON.parse(A.getRefreshRates()); } catch { return []; } },
  setRefreshRate(hz) { try { A.setRefreshRate(hz); } catch { /* browser */ } },
  vibrate(ms) { try { A ? A.vibrate(ms) : navigator.vibrate?.(ms); } catch { /* unsupported */ } },
  setReminders(on) { try { A.setReminders(on); } catch { /* browser */ } },
  notify(title, text) { try { A.notify(title, text); } catch { /* browser */ } },
  exit() { try { A.exit(); } catch { /* browser */ } },
};
