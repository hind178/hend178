#!/bin/bash
# Sofi World — final mixes (run from /home/user/mimo-v4)
set -e
python3 progress/sofi/mix.py out/sofi/A_muted.mp4 public/sofi/a_vo.wav music_a.mp3 out/sofi/SofiWorld_01_Mysterious_Note.mp4 82.4 '[
["paper.mp3",0.3,null,-8,0,0,0],["class.mp3",2.3,15.9,-24,0.5,0.6,0],["paper.mp3",6.9,null,-6,0,0,0],
["yard.mp3",15.9,22.6,-24,0.6,0.6,0],["class.mp3",22.6,27.9,-25,0.4,0.4,0],["birds.mp3",27.9,30.6,-26,0.3,0.3,0],
["bell.mp3",29.08,null,-10,0,0,0],["steps.mp3",30.6,32.3,-16,0.1,0.3,0],["yard.mp3",32.3,63.7,-28,0.5,0.6,0],
["steps.mp3",32.3,34.0,-20,0.1,0.3,0],["steps.mp3",34.9,36.3,-20,0.1,0.3,0],["steps.mp3",63.7,67.2,-18,0.2,0.4,0],
["yard.mp3",67.2,82.4,-29,0.6,2,0]]'
python3 progress/sofi/mix.py out/sofi/B_muted.mp4 public/sofi/b_vo.wav music_b.mp3 out/sofi/SofiWorld_02_Precious_Gift.mp4 87.93 '[
["wardrobe.mp3",0,null,-12,0,0,0],["birds.mp3",0,5.05,-27,0.3,0.4,0],["yard.mp3",5.05,7.05,-28,0.3,0.4,1800],
["class.mp3",7.05,13.55,-24,0.3,0.5,0],["birds.mp3",13.55,30.7,-28,0.5,0.5,0],["sew.mp3",13.6,21.3,-13,0.3,0.6,0],
["wardrobe.mp3",30.7,null,-13,0,0,0],["birds.mp3",30.7,52.94,-28,0.5,0.5,0],["steps.mp3",44.6,46.7,-22,0.1,0.3,0],
["yard.mp3",52.94,55.64,-28,0.3,0.4,1800],["birds.mp3",55.64,58.04,-30,0.3,0.3,1800],["birds.mp3",58.04,71.91,-28,0.5,0.5,0],
["class.mp3",71.91,81.2,-26,0.4,0.8,0]]'
