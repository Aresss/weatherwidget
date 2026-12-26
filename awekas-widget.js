// AWEKAS widget for Scriptable (iPhone home screen and lock screen)
// Shows only values measured by your own weather station: no forecast, no "feels like", no dew point.
// Needs an AWEKAS API key ("AWEKAS Plus" must be active). The script asks for it on the first run,
// stores it in the iPhone Keychain and sends it only to api.awekas.at. Never write it into this file.
// MIT License. Not affiliated with AWEKAS, Bresser, ProWeatherLive or Scriptable.

// ---- Settings ----
const STATION_NAME = "Wetterstation"; // or set the name as "Parameter" of the widget
const WIND_KMH = true;         // false = m/s
const REFRESH_MIN = 10;        // earliest refresh; iOS decides the actual time
const OLD_AFTER_MIN = 30;      // older readings get an orange time

const NAME = (args.widgetParameter || "").trim() || STATION_NAME;
const K_KEY = "awekas.key";
const DE = Device.language().startsWith("de");
const L = (de, en) => (DE ? de : en);
const inApp = !(config.runsInWidget || config.runsInAccessoryWidget);

// ---- Loading ----
const fm = FileManager.local();
const cacheFile = fm.joinPath(fm.cacheDirectory(), "awekas-station.json");
const readCache = () => { try { return JSON.parse(fm.readString(cacheFile)) || {}; } catch (e) { return {}; } };
const log = [];

// AWEKAS shows the key already URL-encoded (%2B, %3D); undo that so it is encoded only once
function plainKey(text) {
  const key = text.replace(/\s+/g, "").replace(/^.*[?&]key=/, "").replace(/&.*$/, "");
  if (!/%[0-9a-f]{2}/i.test(key)) return key;
  try { return decodeURIComponent(key); } catch (e) { return key; }
}

async function apiKey() {
  if (Keychain.contains(K_KEY)) return plainKey(Keychain.get(K_KEY));
  if (!inApp) throw new Error(L("Bitte Skript in Scriptable öffnen", "Open the script in Scriptable"));
  const a = new Alert();
  a.title = "AWEKAS";
  a.message = L("API-Schlüssel aus deinem AWEKAS-Benutzerprofil einfügen. Er wird nur im Schlüsselbund dieses iPhones gespeichert.", "Paste the API key from your AWEKAS user profile. It is stored only in this iPhone's Keychain.");
  a.addSecureTextField(L("API-Schlüssel", "API key"));
  a.addAction(L("Speichern", "Save"));
  a.addCancelAction(L("Abbrechen", "Cancel"));
  const pick = await a.presentAlert();
  const key = plainKey(a.textFieldValue(0));
  if (pick === -1 || !key) throw new Error(L("Kein Schlüssel eingegeben", "No key entered"));
  return key;
}

// Allowed range of each value; anything else is left out instead of being shown
const LIMITS = {
  temperature: [-60, 60], humidity: [0, 100], windspeed: [0, 350], gustspeed: [0, 450],
  winddirection: [0, 360], rainrate: [0, 1000], precipitation: [0, 1000],
  airpress_rel: [850, 1100], uv: [0, 20], solar: [0, 2000],
};

async function load() {
  const key = await apiKey();
  const r = new Request(`https://api.awekas.at/current.php?key=${encodeURIComponent(key)}`);
  r.timeoutInterval = 15;
  let raw;
  try {
    raw = (await r.loadString()) || "";
  } catch (e) {
    throw new Error(L("AWEKAS nicht erreichbar", "AWEKAS not reachable"));
  }
  const status = r.response.statusCode;
  let j = null;
  try { j = JSON.parse(raw); } catch (e) {}
  log.push({ status, error: j ? j.error : "no JSON", fields: j && j.current ? Object.keys(j.current).length : 0 });

  if (j && j.error) {
    const m = String(j.error);
    if (/invalid key/i.test(m)) {
      if (Keychain.contains(K_KEY)) Keychain.remove(K_KEY);
      throw new Error(L("API-Schlüssel ist ungültig", "API key is invalid"));
    }
    Keychain.set(K_KEY, key);
    if (/plus/i.test(m)) throw new Error(L("AWEKAS Plus ist nicht aktiviert", "AWEKAS Plus is not active"));
    if (/quota/i.test(m)) throw new Error(L("Zu viele Abfragen, später erneut", "Too many requests, try later"));
    throw new Error(m.slice(0, 100));
  }
  if (status !== 200 || !j || !j.current) throw new Error(L("Unerwartete Antwort von AWEKAS", "Unexpected answer from AWEKAS") + ` (${status})`);
  Keychain.set(K_KEY, key);

  const v = {};
  for (const [k, [lo, hi]] of Object.entries(LIMITS)) {
    const x = j.current[k];
    const n = x === null || x === undefined || x === "" || typeof x === "boolean" ? NaN : Number(x);
    if (Number.isFinite(n) && n >= lo && n <= hi) v[k] = n;
  }
  const ts = Number(j.current.datatimestamp);
  if (v.temperature === undefined || !ts) throw new Error(L("Noch keine Messwerte bei AWEKAS", "No readings at AWEKAS yet"));
  const data = { time: ts * 1000, v };
  fm.writeString(cacheFile, JSON.stringify(data));
  return data;
}

// ---- Display ----
const INK = new Color("#ffffff"), SOFT = new Color("#a9c3cf"), WARN = new Color("#ffb454");
const nf = (n, d) => n.toLocaleString(DE ? "de-DE" : "en-GB", { useGrouping: false, minimumFractionDigits: d, maximumFractionDigits: d });
const compass = (g) => (DE ? ["N", "NO", "O", "SO", "S", "SW", "W", "NW"] : ["N", "NE", "E", "SE", "S", "SW", "W", "NW"])[Math.round(g / 45) % 8];
const wind = (kmh) => (WIND_KMH ? `${nf(kmh, 0)} km/h` : `${nf(kmh / 3.6, 1)} m/s`);

function tiles(v) {
  const t = [];
  const add = (k, icon, label, text) => { if (v[k] !== undefined) t.push({ icon, label, text: text(v[k]) }); };
  add("humidity", "humidity.fill", L("Feuchte", "Humidity"), (x) => `${nf(x, 0)} %`);
  add("windspeed", "wind", "Wind", (x) => wind(x) + (v.winddirection !== undefined && x > 0 ? ` ${compass(v.winddirection)}` : ""));
  add("precipitation", "drop.fill", L("Regen heute", "Rain today"), (x) => `${nf(x, 1)} mm`);
  add("gustspeed", "wind", L("Böen", "Gusts"), wind);
  add("airpress_rel", "gauge", L("Luftdruck", "Pressure"), (x) => `${nf(x, 0)} hPa`);
  add("rainrate", "cloud.rain.fill", L("Regenrate", "Rain rate"), (x) => `${nf(x, 1)} mm/h`);
  add("solar", "sun.max.fill", L("Strahlung", "Solar"), (x) => `${nf(x, 0)} W/m²`);
  add("uv", "sun.max.fill", "UV-Index", (x) => nf(x, 0));
  return t;
}

const tempText = (v) => (v.temperature === undefined ? "–" : `${nf(v.temperature, 1)}°`);

function timeText(ms) {
  if (!ms) return L("Zeit unbekannt", "Time unknown");
  const d = new Date(ms), f = new DateFormatter();
  f.locale = DE ? "de_DE" : "en_GB";
  f.dateFormat = d.toDateString() === new Date().toDateString() ? "HH:mm" : "d. MMM HH:mm";
  return f.string(d) + (DE ? " Uhr" : "");
}

function text(parent, s, font, color = INK) {
  const t = parent.addText(s);
  t.font = font;
  t.textColor = color;
  t.lineLimit = 1;
  t.minimumScaleFactor = 0.6;
  return t;
}

function icon(parent, name, size, color = SOFT) {
  const s = SFSymbol.named(name) || SFSymbol.named("circle.fill");
  const i = parent.addImage(s.image);
  i.imageSize = new Size(size, size);
  i.tintColor = color;
}

function row(parent, t) {
  const r = parent.addStack();
  r.centerAlignContent();
  r.spacing = 6;
  icon(r, t.icon, 13);
  text(r, t.text, Font.semiboldSystemFont(13));
}

function tile(parent, t, width) {
  const c = parent.addStack();
  c.layoutVertically();
  c.size = new Size(width, 0);
  const top = c.addStack();
  top.centerAlignContent();
  top.spacing = 4;
  icon(top, t.icon, 11);
  text(top, t.label, Font.systemFont(11), SOFT);
  top.addSpacer();
  text(c, t.text, Font.semiboldSystemFont(15));
}

function grid(parent, list, cols, width) {
  for (let i = 0; i < list.length; i += cols) {
    if (i) parent.addSpacer(9);
    const r = parent.addStack();
    r.spacing = 8;
    for (const t of list.slice(i, i + cols)) tile(r, t, width);
  }
}

function lockScreen(w, family, data) {
  const v = data.v, t = tiles(v);
  if (family === "accessoryInline") {
    w.addText([tempText(v), t[0] && t[0].text].filter(Boolean).join(" · "));
  } else if (family === "accessoryCircular") {
    w.addAccessoryWidgetBackground = true;
    const s = w.addText(tempText(v));
    s.font = Font.semiboldSystemFont(18);
    s.minimumScaleFactor = 0.6;
    s.centerAlignText();
  } else {
    const a = w.addText(`${tempText(v)}  ${t[0] ? t[0].text : ""}`);
    a.font = Font.semiboldSystemFont(17);
    if (t[1]) w.addText(t[1].text).font = Font.systemFont(13);
    w.addText(timeText(data.time)).font = Font.systemFont(12);
  }
}

function build(family, data, problem) {
  const w = new ListWidget();
  w.refreshAfterDate = new Date(Date.now() + REFRESH_MIN * 6e4);
  if (family.startsWith("accessory")) {
    if (data.v) lockScreen(w, family, data);
    else w.addText("–");
    return w;
  }
  const g = new LinearGradient();
  g.colors = [new Color("#17465c"), new Color("#0d2733")];
  g.locations = [0, 1];
  w.backgroundGradient = g;
  w.setPadding(14, 15, 14, 15);
  if (!data.v) {
    text(w, NAME, Font.semiboldSystemFont(13), SOFT);
    w.addSpacer(6);
    const t = text(w, problem || L("Keine Daten", "No data"), Font.systemFont(13));
    t.lineLimit = 4;
    return w;
  }
  const old = !data.time || Date.now() - data.time > OLD_AFTER_MIN * 6e4;
  const list = tiles(data.v);
  const head = (p, size) => {
    text(p, NAME, Font.semiboldSystemFont(13), SOFT);
    text(p, tempText(data.v), Font.lightSystemFont(size));
  };
  const foot = (p) => text(p, timeText(data.time), Font.systemFont(11), old ? WARN : SOFT);

  if (family === "small") {
    head(w, 40);
    w.addSpacer(4);
    list.slice(0, 3).forEach((t, i) => { if (i) w.addSpacer(3); row(w, t); });
    w.addSpacer();
    foot(w);
  } else if (family === "medium") {
    const m = w.addStack();
    const left = m.addStack();
    left.layoutVertically();
    left.size = new Size(108, 0);
    head(left, 42);
    left.addSpacer();
    foot(left);
    m.addSpacer();
    const right = m.addStack();
    right.layoutVertically();
    grid(right, list.slice(0, 6), 2, 92);
  } else {
    head(w, 60);
    w.addSpacer(14);
    grid(w, list, 2, 140);
    w.addSpacer();
    foot(w);
  }
  return w;
}

// ---- Start ----
let data, problem;
try {
  data = await load();
} catch (e) {
  problem = e.message || String(e);
  data = readCache(); // keep showing the last reading, with its own time
}

if (config.runsInWidget || config.runsInAccessoryWidget) {
  Script.setWidget(build(config.widgetFamily || "small", data, problem));
} else {
  const a = new Alert();
  a.title = problem ? L("Problem", "Problem") : `${NAME} · ${timeText(data.time)}`;
  a.message = problem || [`${L("Temperatur", "Temperature")}: ${tempText(data.v)}C`, ...tiles(data.v).map((t) => `${t.label}: ${t.text}`)].join("\n");
  a.addAction(L("Vorschau klein", "Preview small"));
  a.addAction(L("Vorschau mittel", "Preview medium"));
  a.addAction(L("Kurzbericht kopieren", "Copy short report"));
  a.addAction(L("API-Schlüssel ändern", "Change API key"));
  a.addCancelAction(L("Schließen", "Close"));
  const pick = await a.presentAlert();
  if (pick === 0) await build("small", data, problem).presentSmall();
  if (pick === 1) await build("medium", data, problem).presentMedium();
  if (pick === 3) {
    if (Keychain.contains(K_KEY)) Keychain.remove(K_KEY);
    try { fm.remove(cacheFile); } catch (e) {}
    try { await load(); } catch (e) {
      const b = new Alert();
      b.title = "Problem";
      b.message = e.message || String(e);
      b.addCancelAction("OK");
      await b.presentAlert();
    }
  }
  if (pick === 2) Pasteboard.copyString(JSON.stringify({ widget: 2, problem, time: data.time, v: data.v, answer: log }));
}
Script.complete();
