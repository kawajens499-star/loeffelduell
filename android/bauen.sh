#!/bin/bash
# Baut und signiert das APK. Braucht (Ubuntu): aapt zipalign apksigner dalvik-exchange libandroid-23-java, JDK,
# android.jar ab API 30 zum Übersetzen (SDK oder org.robolectric:android-all). Ressourcen: Plattform 23 reicht.
# Aufruf: ANDROID_JAR=/pfad/android.jar android/bauen.sh
set -euo pipefail
cd "$(dirname "$0")/.."
: "${ANDROID_JAR:?Pfad zu android.jar angeben}"
B=$(mktemp -d); V=$(sed -n 's/.*versionName="\([^"]*\)".*/\1/p' android/AndroidManifest.xml)
mkdir -p "$B/assets/spiel" "$B/klassen" android/aus
cp -r index.html css js img snd schrift "$B/assets/spiel/"
aapt2 compile --dir android/res -o "$B/res.zip"
aapt2 link -I "${ANDROID_RES:-/usr/lib/android-sdk/platforms/android-23/android.jar}" --manifest android/AndroidManifest.xml -A "$B/assets" -0 mp3 -0 webp -0 woff2 -o "$B/roh.apk" "$B/res.zip"
javac -nowarn -source 8 -target 8 -cp "$ANDROID_JAR" -d "$B/klassen" $(find android/src -name '*.java') 2>&1 | grep -v "Picked up\|warning" || true
dalvik-exchange --dex --min-sdk-version=24 --output="$B/classes.dex" "$B/klassen"
(cd "$B" && zip -q roh.apk classes.dex)
zipalign -f 4 "$B/roh.apk" "$B/glatt.apk"
[ -f android/schluessel/loeffelduell.jks ] || { echo "Schlüssel fehlt: loeffelduell.jks und schluessel.properties nach android/schluessel/ legen (liegen nicht im Repository)."; exit 1; }
. android/schluessel/schluessel.properties
apksigner sign --ks android/schluessel/loeffelduell.jks --ks-key-alias "$alias" --ks-pass "pass:$passwort" --min-sdk-version 24 --out "android/aus/loeffelduell-$V.apk" "$B/glatt.apk"
rm -f "android/aus/loeffelduell-$V.apk.idsig"
apksigner verify --verbose --print-certs "android/aus/loeffelduell-$V.apk" | head -8
ls -la android/aus
