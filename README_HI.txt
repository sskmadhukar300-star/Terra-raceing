TERRARACER - Android APK project

जरूरी:
- यह एक शुरुआती playable 3D driving prototype है, पूर्ण/फाइनल गेम नहीं।
- गेम में 3D कार, सड़क, शहर चुनना, स्पीड/दूरी, और मोबाइल कंट्रोल शामिल हैं।
- स्मारक stylized placeholder 3D models हैं; असली/सटीक मॉडल और विस्तृत मिशन अभी शामिल नहीं हैं।
- कोई paid map या satellite imagery उपयोग नहीं होती।

फोन से APK:
1. इस ZIP को GitHub repository में पूरा upload करें (hidden .github folder सहित)।
2. GitHub में Actions tab खोलें।
3. Android APK Build workflow चुनकर Run workflow दबाएँ।
4. Workflow सफल होने पर Artifacts में TerraRacer-debug-apk डाउनलोड करें।
5. ZIP के अंदर app-debug.apk मिलेगा।

लोकल build:
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug

Vite build output dist/ में बनाता है। Capacitor config में webDir भी dist है।
