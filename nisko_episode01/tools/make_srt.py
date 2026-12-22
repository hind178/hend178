# Build SRT subtitles (ar / en / ku-Badini) timed to the narration pauses. '|' = split into two cues at the nearest pause.
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = json.load(open(os.path.join(ROOT, 'build', 'timing.json'))); SP = json.load(open(os.path.join(ROOT, 'build', 'speech.json')))['speech']
OFF = T['OFF']
AR = [
 "كان يا ما كان، بقديم الزمان،|چانت أكو مرة طيبة، الله ما رزقها بأطفال.",
 "وچانت كل يوم تدعي ربها، وتتمنى يصير عدها طفل،|تفرح بضحكته وتسمع صوته بالبيت.",
 "وبيوم من الأيام، چانت قاعدة تعجن الخبز،|وجارتها تساعدها.",
 "ولما خلصت العجين، قامت تقسمه كرات صغيرة.",
 "تطلعت بكرات العجين،|وتنهدت من كل قلبها وگالت:",
 "يا ربي…|يا ريت لو كل هذني الكرات چانوا أطفالي!",
 "وبعدين تذكرت إنها ناسية شغلة،|فگالت لجارتها:",
 "ديري بالج عالعجين، هسه أروح أجيبها وأرجع.",
 "ومن طلعت من البيت، صار شي عجيب!",
 "الله بقدرته، حوّل كل كرات العجين إلى أطفال صغار!",
 "واحد يصيح: أريد ماي!",
 "والثاني يگول: أريد أكل!",
 "والثالث يبچي ويصيح: يمّه!",
 "الجارة من شافتهم، خافت خوف شديد.",
 "گالت: يا ويلي!|شنو أسوي بكل هذوله؟",
 "ومن شدة خوفها، أخذت المكنسة،|وكنست الأطفال كلهم باتجاه التنور.",
 "بس واحد منهم، چان أصغر من البقية،|بحجم حبة العدس!",
 "مسك المكنسة بإيديه الصغيرة، وتخبّى وراها.",
 "ولما رجعت المرأة للبيت،|تطلعت حولها وگالت:",
 "وين العجين؟",
 "بس جواب جارتها…|راح يغيّر حياتها كلها!",
 "يتبع…",
]
EN = [
 "Once upon a time, long, long ago,|there was a kind woman whom God had not blessed with children.",
 "Every day she prayed to her Lord and wished for a child,|to delight in his laughter and hear his voice at home.",
 "One day, she was sitting and kneading bread,|and her neighbour was helping her.",
 "When the dough was ready, she divided it into little balls.",
 "She looked at the balls of dough,|sighed from the bottom of her heart, and said:",
 "\"Oh Lord…|if only all these balls were my children!\"",
 "Then she remembered something she had forgotten,|so she said to her neighbour:",
 "\"Keep an eye on the dough. I'll go get it and come right back.\"",
 "As soon as she left the house, something wondrous happened!",
 "By His power, God turned all the dough balls into little children!",
 "One shouted: \"I want water!\"",
 "Another said: \"I want food!\"",
 "And a third cried and called: \"Mama!\"",
 "When the neighbour saw them, she was terribly frightened.",
 "She said: \"Oh no!|What will I do with all of them?\"",
 "And in her great fear, she took the broom|and swept all the children towards the oven.",
 "But one of them was smaller than the rest…|the size of a lentil!",
 "He held on to the broom with his tiny hands and hid behind it.",
 "When the woman came back home,|she looked around and said:",
 "\"Where is the dough?\"",
 "But her neighbour's answer…|would change her whole life!",
 "To be continued…",
]
KU = [
 "هەبوو نەبوو، د دەمێن کەڤن دا،|ژنەکا باش هەبوو، خودێ زارۆک نەدابوونێ.",
 "هەمی رۆژان دوعا ژ خودێ دکرن و هیڤی دکر زارۆکەک هەبیت،|دا ب کەنیێن وی شاد ببیت و دەنگێ وی د مال دا ببهیسیت.",
 "رۆژەکێ، رونشتبوو هەڤیرێ نانی دسترا،|و جیرانا وێ هاریکاریا وێ دکر.",
 "دەمێ هەڤیر خلاس بووی، کرە گۆگلکێن بچویک.",
 "بەرێ خۆ دا گۆگلکێن هەڤیری،|ژ دل ئاخینک کێشا و گۆت:",
 "«یا خودێ…|خۆزی ئەڤ هەمی گۆگلکە زارۆکێن من بانە!»",
 "پاشی هاتە بیرا وێ کو تشتەک ژ بیرا وێ چوویە،|ڤێجا گۆتە جیرانا خۆ:",
 "«ئاگەهـ ژ هەڤیری هەبیت، نوکە دچم دئینم و دزڤڕم.»",
 "دەمێ ژ مال دەرکەفتی، تشتەکێ سەیر چێبوو!",
 "خودێ ب شیانێن خۆ، هەمی گۆگلکێن هەڤیری کرنە زارۆکێن بچویک!",
 "ئێکی گازی دکر: «ئاڤ دڤێت!»",
 "یێ دووێ دگۆت: «خوارن دڤێت!»",
 "یێ سێیێ دگری و گازی دکر: «دایێ!»",
 "دەمێ جیرانێ ئەو دیتین، گەلەک ترسیا.",
 "گۆت: «وەی ل من!|ئەز دێ چ ب ڤان هەمیان کەم؟»",
 "و ژ ترسا خۆ، گێزک هەلگرت|و هەمی زارۆک بەرەڤ تەنووری مالاشتن.",
 "بەس ئێک ژ وان ژ یێن دی بچویکتر بوو،|ب قاسێ دەندکەکا نیسکێ!",
 "ب دەستێن خۆ یێن بچویک گێزک گرت و ل پشت ڤەشارت.",
 "دەمێ ژن زڤڕییە مال،|بەرێ خۆ دا دۆرێن خۆ و گۆت:",
 "«هەڤیر کیڤەیە؟»",
 "بەس بەرسڤا جیرانا وێ…|دێ هەمی ژیانا وێ گوهۆڕیت!",
 "بەردەوامە…",
]
def cues(lines):
    out = []
    for i, (a, b) in enumerate(T['lines']):
        parts = lines[i].split('|')
        if len(parts) == 1: out.append((a, b, parts[0])); continue
        gaps = [(s1[1], s2[0]) for s1, s2 in zip(SP, SP[1:]) if a - 0.05 <= s1[1] and s2[0] <= b + 0.05]
        target = a + (b - a) * len(parts[0]) / (len(parts[0]) + len(parts[1]))
        if gaps: g = min(gaps, key=lambda g: abs((g[0] + g[1]) / 2 - target)); m1, m2 = g
        else: m1 = m2 = target
        out += [(a, m1, parts[0]), (m2, b, parts[1])]
    return out
def ts(x):
    x += OFF; ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'
for code, L in [('ar', AR), ('en', EN), ('ku', KU)]:
    assert len(L) == 22
    c = cues(L)
    with open(os.path.join(ROOT, 'deliverables', 'subtitles', f'Nisko_Ep01_{code}.srt'), 'w', encoding='utf-8') as fh:
        for k, (a, b, txt) in enumerate(c, 1):
            b = max(b + 0.25, a + 1.0)  # linger a little after speech ends
            if k < len(c): b = min(b, c[k][0] - 0.05)
            fh.write(f'{k}\n{ts(a)} --> {ts(b)}\n{txt}\n\n')
    print(code, len(c), 'cues')
