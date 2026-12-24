#!/bin/sh
# Makes the key that signs releases for Google Play. Run once, in your own terminal.
# The key and its password stay on this Mac (both files are git-ignored) and are never printed.
set -eu
cd "$(dirname "$0")"
[ ! -e upload.jks ] && [ ! -e keystore.properties ] || { echo "Avain on jo olemassa, mitään ei muutettu."; exit 1; }

umask 077
KEYTOOL="${JAVA_HOME:-/opt/homebrew/opt/openjdk@17}/bin/keytool"
KEY_PASSWORD="$(openssl rand -hex 24)"
export KEY_PASSWORD
"$KEYTOOL" -genkeypair -keystore upload.jks -storetype PKCS12 -alias upload -keyalg RSA -keysize 4096 \
  -validity 10950 -dname "CN=Lutakko, O=Voon IQ Oy, C=FI" -storepass:env KEY_PASSWORD
printf 'storeFile=upload.jks\nstorePassword=%s\nkeyAlias=upload\n' "$KEY_PASSWORD" > keystore.properties
echo "Valmis. Tallenna nämä kaksi tiedostoa myös varmuuskopioon:"
echo "  $PWD/upload.jks"
echo "  $PWD/keystore.properties"
