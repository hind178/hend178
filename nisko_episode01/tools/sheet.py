# contact sheet of build/stills/*.jpg -> argv[1]
import glob,subprocess,sys
fs=sorted(glob.glob('build/stills/t*.jpg')); n=len(fs); cols=int(sys.argv[2]) if len(sys.argv)>2 else 4
subprocess.run(['ffmpeg','-loglevel','error','-y']+sum([['-i',f] for f in fs],[])+['-filter_complex',''.join(f'[{i}:v]scale=480:270[v{i}];' for i in range(n))+''.join(f'[v{i}]' for i in range(n))+f'xstack=inputs={n}:fill=black:layout='+'|'.join(f'{(i%cols)*480}_{(i//cols)*270}' for i in range(n))+'[o]','-map','[o]',sys.argv[1]])
