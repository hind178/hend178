import cv2, numpy as np, json, sys
from PIL import Image
R = {k: cv2.imread(f"raw/{k}.png") for k in ["Mimo_Reference","Father_Bearded","Family_Reference","Hind_Adult_Approved","Mimo_Parts_Sheet"]}
# name: (sheet, x0,y0,x1,y1, tol)
C = {
 # Adult Hind (approved)
 "hind_portrait":("Hind_Adult_Approved",0,0,470,660,14),
 "hind_front":("Hind_Adult_Approved",452,55,648,605,7),
 "hind_side_r":("Hind_Adult_Approved",640,55,760,605,7),
 "hind_side_l":("Hind_Adult_Approved",755,80,880,605,14),
 "hind_back":("Hind_Adult_Approved",872,55,1012,605,7),
 "hind_hug":("Hind_Adult_Approved",895,640,1240,1024,14),
 "hind_write":("Hind_Adult_Approved",0,650,315,1024,14),
 "hind_read":("Hind_Adult_Approved",1225,640,1536,1024,14),
 # child + family
 "child_portrait":("Family_Reference",0,0,305,370,12),
 "child_front":("Family_Reference",640,20,755,310,12),
 "child_side_r":("Family_Reference",762,20,862,310,12),
 "mother":("Family_Reference",0,410,250,688,12),
 "father_bust":("Family_Reference",245,410,505,685,12),
 "brother":("Family_Reference",40,750,250,955,12),
 "sister":("Family_Reference",250,750,470,955,12),
 "mimo_big_nut":("Family_Reference",470,590,765,955,12),
 "mimo_run":("Family_Reference",955,620,1150,790,12),
 "mimo_sit_nut":("Family_Reference",865,620,962,790,12),
 "mimo_sleep":("Family_Reference",1265,620,1410,790,12),
 # father sheet
 "father_portrait":("Father_Bearded",0,0,440,520,12),
 "father_front":("Father_Bearded",425,15,535,500,12),
 "father_jacket":("Father_Bearded",1293,532,1422,748,12),
 "father_arm_reach":("Father_Bearded",703,526,876,612,12),
 "father_arm_straight":("Father_Bearded",548,530,608,766,12),
 "father_arm_bent":("Father_Bearded",617,532,768,685,12),
 # Mimo reference
 "mimo_flower":("Mimo_Reference",0,150,485,1000,12),
 "mimo_baby":("Mimo_Reference",525,125,705,295,12),
 "mimo_young":("Mimo_Reference",730,85,945,295,12),
 "mimo_adol":("Mimo_Reference",975,40,1185,295,12),
 "mimo_adult":("Mimo_Reference",1210,15,1495,295,12),
 "mimo_sleeping":("Mimo_Reference",475,460,690,615,12),
 "mimo_curious":("Mimo_Reference",690,455,848,615,12),
 "mimo_eating":("Mimo_Reference",848,455,1012,615,12),
 "mimo_surprised":("Mimo_Reference",1015,455,1178,615,12),
 "mimo_happy":("Mimo_Reference",1178,455,1345,615,12),
 "mimo_alert":("Mimo_Reference",1345,455,1536,615,12),
 "mimo_running2":("Mimo_Reference",480,735,690,905,12),
 "mimo_cupboard":("Mimo_Reference",1092,700,1305,905,12),
 "mimo_walnut":("Mimo_Reference",1300,720,1510,905,12),
 "father_surprised":("Father_Bearded",1122,178,1260,342,12),
 "father_thinking":("Father_Bearded",1398,12,1534,180,12),
 "father_worried":("Father_Bearded",1260,178,1398,342,12),
 "hind_surprised":("Hind_Adult_Approved",1408,0,1536,202,12),
 "hind_worried":("Hind_Adult_Approved",1408,203,1536,398,12),
 "hind_joy":("Hind_Adult_Approved",1002,402,1142,584,12),
 "hind_smile":("Hind_Adult_Approved",1002,0,1138,202,12),
 "child_dreamy":("Family_Reference",1215,165,1365,322,12),
 "child_surprised":("Family_Reference",1364,15,1510,165,12),
 "child_laugh":("Family_Reference",1212,15,1364,165,12),
 "prop_walnut":("Mimo_Parts_Sheet",190,860,405,995,20),
 "prop_pistachio":("Mimo_Parts_Sheet",405,890,590,990,20),
 "prop_milk":("Mimo_Parts_Sheet",570,870,740,995,20),
 "prop_leaves":("Mimo_Parts_Sheet",730,850,905,975,20),
}
def lab(img): return cv2.cvtColor(img, cv2.COLOR_BGR2LAB).astype(np.float32)
def cut(sheet,x0,y0,x1,y1,tol):
    im = R[sheet][y0:y1, x0:x1].copy()
    L = lab(cv2.GaussianBlur(im,(3,3),0))
    border = np.concatenate([L[0],L[-1],L[:,0],L[:,-1]])
    bg = np.median(border,axis=0)
    d = np.linalg.norm(L-bg,axis=2)
    near = (d < tol).astype(np.uint8)
    n, lbl = cv2.connectedComponents(near, connectivity=4)
    edge = set(np.unique(np.concatenate([lbl[0],lbl[-1],lbl[:,0],lbl[:,-1]])))-{0}
    bgm = np.isin(lbl, list(edge)) & (near>0)
    fg = (~bgm).astype(np.uint8)*255
    # remove tiny islands (text specks)
    n2,l2,st,_ = cv2.connectedComponentsWithStats(fg,8)
    keep = np.zeros_like(fg)
    big = st[1:,cv2.CC_STAT_AREA].max() if n2>1 else 0
    H,W=fg.shape
    for i in range(1,n2):
        x,y,w,h,area=st[i]
        touches = x<=1 or y<=1 or x+w>=W-1 or y+h>=H-1
        if area==big or (area>max(60,big*0.02) and not touches): keep[l2==i]=255
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((3,3),np.uint8))
    a = cv2.GaussianBlur(keep,(5,5),0).astype(np.float32)/255
    # soft edge: partial alpha by color distance near boundary
    soft = np.clip((d-tol*0.5)/(tol*1.5),0,1)
    a = np.where(keep>0, np.maximum(a*0.0+1.0* (cv2.erode(keep,np.ones((3,3)))>0), np.minimum(a,soft)), np.minimum(a,soft))
    rgba = cv2.cvtColor(im, cv2.COLOR_BGR2BGRA); rgba[...,3]=(a*255).astype(np.uint8)
    ys,xs = np.where(rgba[...,3]>8)
    if len(xs): rgba = rgba[max(ys.min()-2,0):ys.max()+3, max(xs.min()-2,0):xs.max()+3]
    return rgba
only = sys.argv[1:] 
for k,v in C.items():
    if only and k not in only: continue
    cv2.imwrite(f"public/parts/{k}.png", cut(*v))
print("done", len(C))
