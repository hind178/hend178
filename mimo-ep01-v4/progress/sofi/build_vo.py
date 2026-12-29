# Builds the processed VO segments and one combined narration track per story + timeline JSON.
import subprocess, json, os
D = '/home/user/mimo-v4/public/sofi/vo'
P = D + '/p'; os.makedirs(P, exist_ok=True)
TRIM = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse"
SQZ = "silenceremove=stop_periods=-1:stop_threshold=-42dB:stop_duration=0.42:stop_silence=0.32"
FX = {'n': f"{SQZ},atempo=1.08,{TRIM}",          # narrator (grandmother)
      'kid': f"{SQZ},rubberband=pitch=1.12:window=short:transients=crisp:phase=independent:formant=preserved,{TRIM}",         # girls: slight pitch lift
      'mom': f"{SQZ},{TRIM}"}
def kind(n):
	return 'kid' if any(x in n for x in ('sara', 'rawan', 'mar')) else 'mom' if 'mom' in n else 'n'
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
# (segment, gap BEFORE it, speaker, subtitle text exactly as the user's script)
A = [('a_n1', 0.35, 'N', 'يوم من الأيام، روان فتحت حقيبتها بالمدرسة ولكت ورقة مكتوب بيها:|«باچر لا تجيبين وياچ فطور!»'),
     ('a_n2', 0.9, 'N', 'الغريب إن روان أصلاً بأغلب الأيام ما چانت تجيب وياها فطور.|بوقت الفرصة، چانت تكعد وحدها وتشرب مي، حتى محد ينتبه عليها.'),
     ('a_n3', 0.8, 'N', 'طول اليوم ظلت تفكر: منو حط هاي الورقة؟ وليش؟'),
     ('a_n4', 1.0, 'N', 'ثاني يوم دگ جرس الفرصة، وروان رجعت كعدت بمكانها المعتاد.'),
     ('a_n5', 0.6, 'N', 'فجأة إجت سارة وكعدت يمها، وطلعت سندويچين من حقيبتها. گالتلها:'),
     ('a_sara1', 0.3, 'S', '«أمي دائماً تسويلي سندويچين، وأنا ما أگدر آكلهم وحدي…|شرايچ نتقاسم الفطور كل يوم؟»'),
     ('a_n6', 0.5, 'N', 'روان سألتها:'),
     ('a_rawan1', 0.25, 'R', '«إنتِ كتبتي الورقة؟»'),
     ('a_n7', 0.55, 'N', 'سارة ضحكت وگالت:'),
     ('a_sara2', 0.25, 'S', '«إي، استحيت أحچي وياچ قدام البنات.»'),
     ('a_n8', 0.9, 'N', 'ومن ذاك اليوم، صار عند روان شي تنتظره كل صباح بالمدرسة.|مو السندويچ… وإنما صديقتها.'),
     ('a_n9', 0.8, 'N', 'أحياناً أبسط تصرف نسويه، ممكن يصير أجمل ذكرى بحياة شخص ثاني.'),
     ('a_q', 1.0, 'N', 'تتذكرون شخص سوّى وياكم موقف حلو بالطفولة وما نسيتوه لحد اليوم؟')]
B = [('b_n0', 0.35, 'N', 'مريم ما چانت تعرف إن المقلمة اللي رفضتها، تحمل جزء من طفولة أمها.'),
     ('b_n1', 0.9, 'N', 'مريم چانت تتمنى تشتري مقلمة جديدة مثل مقالم صديقاتها بالمدرسة.|بس بيوم من الأيام، أمها جابتلها مقلمة قماش خاطتها بإيدها، وعليها وردة صفرة صغيرة.'),
     ('b_n2', 0.5, 'N', 'مريم من شافتها گالت:'),
     ('b_mar1', 0.25, 'M', '«يمّه، هاي مو مثل مقالم البنات!»'),
     ('b_n3', 0.5, 'N', 'وحطتها على الرف، وما استخدمتها.'),
     ('b_n4', 0.9, 'N', 'بعد كم يوم، مريم چانت تدور على شي بخزانة أمها، ولكت حقيبة مدرسية قديمة، مقصوص جزء منها.|لاحظت إن لون القماش نفس لون مقلمتها.'),
     ('b_n5', 0.6, 'N', 'أخذت الحقيبة وراحت لأمها وسألتها:'),
     ('b_mar2', 0.25, 'M', '«يمّه، هاي حقيبة منو؟»'),
     ('b_n6', 0.5, 'N', 'ابتسمت أمها وگالت:'),
     ('b_mom1', 0.25, 'O', '«هاي حقيبتي من چنت بعمرك. ما گدرت أكمل دراستي،|بس بقيت محتفظة بيها كل هالسنين.|أخذت منها قطعة قماش حتى أسويلچ مقلمة.»'),
     ('b_n7', 0.8, 'N', 'مريم سكتت، وراحت جابت المقلمة وحطت بيها أقلامها.|ومن ثاني يوم، صارت تاخذها وياها للمدرسة.'),
     ('b_n8', 0.6, 'N', 'لأنها فهمت إن أمها ما أهدتها مجرد مقلمة… أهدتها قطعة من طفولتها.'),
     ('b_q', 1.0, 'N', 'شنو أغلى هدية أخذتوها من أمهاتكم وبقيت بذاكرتكم؟')]
out = {}
for story, L in (('a', A), ('b', B)):
	t = 0.0; segs = []; parts = []
	for name, gap, who, sub in L:
		f = f'{P}/{name}.wav'
		subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/{name}.mp3', '-af', FX[kind(name)], '-ar', '48000', '-ac', '1', f], check=True)
		t += gap; d = dur(f)
		segs.append({'id': name, 'who': who, 'a': round(t, 3), 'b': round(t + d, 3), 'sub': sub})
		parts.append((t, f)); t += d
	total = t
	# combined track
	inp = []; fl = []
	for i, (st, f) in enumerate(parts):
		inp += ['-i', f]; fl.append(f'[{i}]adelay={int(st * 1000)}|{int(st * 1000)}[d{i}]')
	fl.append(''.join(f'[d{i}]' for i in range(len(parts))) + f'amix=inputs={len(parts)}:normalize=0[o]')
	subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', ';'.join(fl), '-map', '[o]', '-ar', '48000', '-ac', '1', f'{D}/../{story}_vo.wav'], check=True)
	out[story] = {'total': round(total, 3), 'segs': segs}
	print(story, round(total, 2)); [print(' ', s['id'], s['a'], s['b']) for s in segs]
json.dump(out, open('/home/user/mimo-v4/src/sofi/vo.json', 'w'), ensure_ascii=False, indent=1)
