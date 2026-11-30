import cv2, numpy as np, json
RIGS = {
 "mimo_big_nut": {"tail":{"poly":[(0,0),(178,0),(178,38),(128,58),(112,140),(92,220),(80,326),(0,326)],"pivot":(105,285)},
                  "head":{"poly":[(108,22),(205,12),(228,85),(234,140),(205,168),(150,174),(118,142),(112,80)],"pivot":(170,170)},
                  "paws":{"poly":[(162,168),(236,160),(238,228),(160,230)],"pivot":(200,225)}},
 "mimo_flower":  {"tail":{"poly":[(0,40),(484,0),(484,250),(400,230),(385,130),(300,105),(200,115),(150,190),(128,340),(105,520),(80,700),(0,700)],"pivot":(150,640)},
                  "head":{"poly":[(185,105),(395,100),(405,235),(380,335),(300,375),(220,355),(195,250)],"pivot":(295,380)}},
 "mimo_cupboard":{"tail":{"poly":[(112,0),(212,0),(212,96),(150,92),(118,62)],"pivot":(150,82)},
                  "head":{"poly":[(28,22),(96,18),(102,80),(70,93),(32,88)],"pivot":(92,76)}},
}
meta={}
for name, parts in RIGS.items():
    im = cv2.imread(f"public/parts/{name}.png", cv2.IMREAD_UNCHANGED)
    H,W = im.shape[:2]
    base = im.copy(); allmask = np.zeros((H,W),np.uint8)
    meta[name]={"w":W,"h":H,"parts":{}}
    for pn,p in parts.items():
        m = np.zeros((H,W),np.uint8); cv2.fillPoly(m,[np.array(p["poly"],np.int32)],255)
        soft = cv2.GaussianBlur(m,(7,7),0).astype(np.float32)/255
        layer = im.copy(); layer[...,3] = (layer[...,3].astype(np.float32)*soft).astype(np.uint8)
        cv2.imwrite(f"public/rig/{name}__{pn}.png", layer)
        allmask |= cv2.erode(m,np.ones((5,5),np.uint8))
        meta[name]["parts"][pn]={"pivot":p["pivot"]}
    # base: inpaint RGB inside part regions so small rotations do not reveal a second face/tail
    rgb = cv2.inpaint(np.ascontiguousarray(im[...,:3]), allmask, 9, cv2.INPAINT_TELEA)
    rgb = cv2.GaussianBlur(rgb,(9,9),0)*(allmask[...,None]>0) + rgb*(allmask[...,None]==0)
    base[...,:3] = rgb.astype(np.uint8)
    cv2.imwrite(f"public/rig/{name}__base.png", base)
json.dump(meta, open("src/rigs.json","w"), indent=1)
print("rigs ok")
