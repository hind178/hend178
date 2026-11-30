# Procedural watercolor stage plates (stand-ins: no environment art was supplied)
import numpy as np, cv2
W,H=1080,1920; rng=np.random.default_rng(7)
def noise(scale, seed):
    r=np.random.default_rng(seed); s=r.random((H//scale+2,W//scale+2)).astype(np.float32)
    return cv2.resize(s,(W,H),interpolation=cv2.INTER_CUBIC)
def paper():
    n=noise(3,1)*0.5+noise(12,2)*0.3+noise(60,3)*0.2
    base=np.array([236,244,250],np.float32)  # BGR cream
    return base[None,None,:]*(0.94+0.08*n[...,None])
def wash(img, mask, color, opacity=0.6, seed=0, edge=0.35):
    m=mask.astype(np.float32)
    n=noise(25,seed+10)*0.6+noise(90,seed+20)*0.4
    m=cv2.GaussianBlur(m,(0,0),18)*(0.75+0.5*n)
    m=np.clip(m,0,1)
    edges=np.clip(cv2.Laplacian(cv2.GaussianBlur(m,(0,0),3),cv2.CV_32F)*-30,0,1)*edge  # pigment pooling at edges
    gran=(noise(2,seed+30)-0.5)*0.15
    a=np.clip(m*opacity*(1+gran)+edges*opacity,0,1)[...,None]
    c=np.array(color[::-1],np.float32)[None,None,:]
    return img*(1-a)+ (img*c/255.0)*a   # multiply-style glaze
def rect(x0,y0,x1,y1):
    m=np.zeros((H,W),np.uint8); cv2.rectangle(m,(x0,y0),(x1,y1),1,-1); return m
def ell(cx,cy,rx,ry):
    m=np.zeros((H,W),np.uint8); cv2.ellipse(m,(cx,cy),(rx,ry),0,0,360,1,-1); return m
def save(n,img): cv2.imwrite(f"public/bg/{n}.jpg", np.clip(img,0,255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY,93])
# living room with TV glow (TV seen side-on as a glowing panel; no programme content)
im=paper(); im=wash(im,rect(0,0,W,1250),(236,214,178),0.55,1); im=wash(im,rect(0,1250,W,H),(196,160,120),0.6,2)
im=wash(im,ell(540,1560,430,120),(170,90,80),0.45,3); im=wash(im,rect(80,300,330,620),(190,215,235),0.5,4)
save("tvroom",im)
# TV screen close: blue sky with clouds (generic sky only)
im=paper(); im=wash(im,rect(0,0,W,H),(120,175,225),0.85,5,0.2)
for i,(x,y) in enumerate([(250,500),(760,780),(420,1150),(820,1450),(200,1650)]): im=wash(im,ell(x,y,220,80),(255,255,255),0.0,6+i)
for i,(x,y) in enumerate([(250,500),(760,780),(420,1150),(820,1450),(200,1650)]):
    m=cv2.GaussianBlur(ell(x,y,210,70).astype(np.float32),(0,0),25)[...,None]; im=im*(1-m*0.75)+255*m*0.75
save("sky",im)
# seasons / years pass
im=paper(); im=wash(im,rect(0,0,W,700),(235,200,150),0.5,8); im=wash(im,rect(0,650,W,1350),(215,225,170),0.45,9); im=wash(im,rect(0,1300,W,H),(200,175,140),0.5,10)
save("years",im)
# doorway / home entrance
im=paper(); im=wash(im,rect(0,0,W,H),(238,222,195),0.5,11); im=wash(im,rect(300,250,800,1500),(170,130,95),0.55,12); im=wash(im,rect(360,320,740,1460),(250,236,205),0.6,13)
im=wash(im,rect(0,1500,W,H),(190,150,115),0.55,14); save("door",im)
# warm plain (close-ups)
im=paper(); im=wash(im,ell(540,900,700,900),(240,210,170),0.5,15); save("warm",im)
im=paper(); im=wash(im,ell(540,900,700,900),(205,215,225),0.45,16); save("cool",im)
# dining table
im=paper(); im=wash(im,rect(0,0,W,1150),(238,214,180),0.5,17); im=wash(im,rect(0,1100,W,H),(165,115,80),0.65,18); im=wash(im,ell(540,1150,520,60),(245,235,215),0.4,19)
save("table",im)
# room (Hind returns home; brother's room)
im=paper(); im=wash(im,rect(0,0,W,1400),(232,218,196),0.5,20); im=wash(im,rect(0,1400,W,H),(185,150,118),0.6,21); im=wash(im,rect(620,560,1080,1400),(200,165,125),0.35,22)
save("room",im)
# hallway with coat hook rail
im=paper(); im=wash(im,rect(0,0,W,H),(226,214,192),0.55,23); im=wash(im,rect(0,430,W,470),(130,95,70),0.7,24,0.5); im=wash(im,rect(0,1550,W,H),(180,140,105),0.6,25)
save("hall",im)
print("bg ok")
