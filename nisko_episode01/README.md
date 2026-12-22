# حكايات جدتي — نيسكو الصغير — الحلقة ١: «أمنية الأم»

**الفيديو النهائي:** `output/Nisko_Episode01_Aminat_Al_Umm.mp4` — 1920×1080 (16:9 يوتيوب)، 30fps، H.264 + AAC، ≈109.5 ث.

## كيف صُنع
- كل إطار يُرسم برمجياً (SVG) كدالة للزمن، ثم يُلتقط بـ Chromium (Playwright) ويُرمَّز بـ FFmpeg. لا صور مولّدة بالذكاء الاصطناعي ولا مقاطع جاهزة.
- الشخصيات مُرَكّبة بهياكل قابلة للتحريك (أذرع IK، رمش، اتجاه نظر، مزامنة شفاه مع غلاف صوت الرواية).
- الخلفيات مرسومة متجهياً ومعالجة بفلتر «طلاء» وورق، ومُصيّرة مسبقاً بدقة 2×.
- الرواية: ملف ElevenLabs الأصلي **دون أي تعديل** (مُزاح فقط 3.5 ث بعد المقدمة). المشاهد مُزامنة مع فواصل الصمت.
- الموسيقى والمؤثرات: مُركّبة برمجياً بالكامل (`src/audio/sound_design.py`) — عود/ناي/بيانو/وتريات/أجراس **محاكاة**، وليست تسجيلات آلات حقيقية. الرواية أعلى من الخلفية بحوالي 21 dB أثناء الكلام.

## البنية
```
src/engine.js               محرك الإطارات (Chromium)
src/render.js               stills | sheet | video
src/timeline.js             يختار اللقطة حسب الزمن
src/shots_a.js / shots_b.js  42 لقطة (المقدمة + 8 مشاهد + الخاتمة)
src/characters/              villager.js (الأم، الجارة، المارة)، kid.js (نيسكو والأطفال)، rig.js
src/environments/backgrounds.js  القرية، الشارع، المطبخ، طاولة المقدمة
src/scenes/kit.js, props.js  كاميرا، إضاءة، غبار، شرر، طاولة، مكنسة، باب، تنور...
src/audio/sound_design.py    الموسيقى + المؤثرات + المزج
tools/                       محاذاة الرواية، غلاف الصوت، أوراق المراجع
deliverables/                مراجع الشخصيات والبيئات، لوحة القصة، جدول التوقيت، برومبتات
```

## إعادة البناء
```bash
node src/build_backgrounds.js        # الخلفيات
python3 tools/envelope.py            # غلاف صوت الرواية (مزامنة الشفاه)
node src/render.js video 1 0 109.5 4 # الفيديو الصامت
python3 src/audio/sound_design.py    # الصوت
ffmpeg -i build/video_silent.mp4 -i build/mix.wav -c:v copy -c:a aac -b:a 192k -shortest output/Nisko_Episode01_Aminat_Al_Umm.mp4
```
المقدمة (0–5.2 ث) والخاتمة (102–109.5 ث) لقطات مستقلة في `shots_a.js`/`shots_b.js` يمكن إعادة استخدامها للحلقات القادمة بتغيير العنوان فقط.
