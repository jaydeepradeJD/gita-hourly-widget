// Variables used by Scriptable.
// icon-color: deep-orange; icon-glyph: download;
// 1-Tap Installer & Updater for Bhagavad Gītā 700-Verse iPhone Widget
const URL = "https://raw.githubusercontent.com/jaydeepradeJD/gita-hourly-widget/main/ios/GitaHourlyWidget.scriptable.js";
const NAME = "Gita Hourly.js";

const code = await new Request(URL).loadString();
if (!code || code.length < 10000) {
  throw new Error("Could not download widget script. Please check your internet connection.");
}

let fm;
try { fm = FileManager.iCloud(); } catch (_) { fm = FileManager.local(); }
const path = fm.joinPath(fm.documentsDirectory(), NAME);
fm.writeString(path, code);

const alert = new Alert();
alert.title = "Gita Hourly Installed!";
alert.message = "All 700 verses are ready.\n\n1. Long-press your Home Screen → + → Scriptable\n2. Long-press widget → Edit Widget\n3. Choose 'Gita Hourly' & set When Interacting → Run Script";
alert.addAction("Done");
await alert.presentAlert();
Script.complete();
