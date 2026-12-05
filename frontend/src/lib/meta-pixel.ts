/**
 * Public Meta dataset id. The env var wins when the host sets it at build time.
 * The fallback is the dataset already installed on kinedoux.com.
 */
const FROM_ENV = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
export const META_PIXEL_ID = /^\d{8,20}$/.test(FROM_ENV) ? FROM_ENV : "2399710514127012";

/**
 * Only these hosts may send events to the live ad pixels. Localhost and preview
 * hosts stay silent. Keep in step with TRACKING_HOSTS in backend/app/config.py.
 */
export const LIVE_HOSTS: readonly string[] = ["kinedoux.com", "www.kinedoux.com"];

export function isLiveSite(): boolean {
  return typeof window !== "undefined" && LIVE_HOSTS.includes(window.location.hostname);
}

/** Head snippet. PageView is queued at once; fbevents.js itself is fetched after page load or first interaction. */
export function metaPixelBootScript(id: string): string {
  if (!/^\d{8,20}$/.test(id)) return "";
  return `(function(pixelId){
    if (${JSON.stringify(LIVE_HOSTS)}.indexOf(location.hostname) === -1) return;
    var path = location.pathname;
    if (path === "/admin" || path.indexOf("/admin/") === 0) return;
    if (window.fbq) return;
    var fbq = window.fbq = function(){
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
      else fbq.queue.push(arguments);
    };
    if (!window._fbq) window._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    // fbevents.js (~270 KB with its config) is fetched after the page has loaded, or at the visitor's first
    // touch, scroll or key, whichever comes first, so it doesn't compete with the banner on slow phones.
    // Events wait in fbq.queue meanwhile; the server relay sends the same PageView right away.
    var started = false;
    var kick = ["pointerdown", "touchstart", "scroll", "keydown"];
    function loadFb(){
      if (started) return;
      started = true;
      for (var i = 0; i < kick.length; i++) removeEventListener(kick[i], loadFb, true);
      var script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    }
    for (var k = 0; k < kick.length; k++) addEventListener(kick[k], loadFb, { capture: true, passive: true, once: true });
    function afterLoad(){ setTimeout(loadFb, 1500); }
    if (document.readyState === "complete") afterLoad();
    else addEventListener("load", afterLoad, { once: true });
    var uuid = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(16) + Math.random().toString(16).slice(2));
    var eventId = "evt_pv_" + uuid;
    window.__kdPv = { path: location.pathname, eventId: eventId };
    fbq("init", pixelId);
    fbq("track", "PageView", {}, { eventID: eventId });
  })("${id}");`;
}
