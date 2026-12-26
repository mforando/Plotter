"""Turn dog photos into outlines, patches of fur colour and dark details, ready for pens.

    npm run dogs:photos          first, download photos from the Dog CEO API
    npm run dogs:cut             cut every dog out of its photo (slow, about a second each)
    npm run dogs:trace           trace the chosen dogs and William into src/assets/beach-dogs.js

Needs Python with torch, torchvision, opencv-python and numpy. Choose the dogs, and mark their
eyes and nose, in tools/portraits/beach-dogs.json. Nothing is uploaded anywhere.
"""
import json, os, sys
import cv2, numpy as np

CACHE='node_modules/.cache/plotter-dogs/'
SIZE=360
def rings(mask,eps=.9,least=20):
    m=np.pad(mask.astype(np.uint8),1); up=cv2.resize(m*255,None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC); up=(cv2.GaussianBlur(up,(0,0),2)>127).astype(np.uint8)
    out=[]
    for c in cv2.findContours(up,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)[0]:
        if cv2.contourArea(c)<least*9: continue
        c=cv2.approxPolyDP(c,eps*3*.6,True)[:,0]/3-1
        if len(c)>2: out.append([int(v) for v in np.round(c*2).ravel()])   # half pixels
    return out
def clean(mask,least):
    n,l,s,_=cv2.connectedComponentsWithStats(mask.astype(np.uint8)); keep=np.zeros(n,bool); keep[1:]=s[1:,4]>=least; return keep[l]
def thin(m):
    # Zhang-Suen: wear a shape down to its centre line
    m=np.pad(m.astype(np.uint8),1)
    while True:
        gone=0
        for step in (0,1):
            P=[np.roll(m,q,(0,1)) for q in ((1,0),(1,-1),(0,-1),(-1,-1),(-1,0),(-1,1),(0,1),(1,1))]
            B=sum(x.astype(int) for x in P); A=sum(((P[i]==0)&(P[(i+1)%8]==1)).astype(int) for i in range(8))
            c=(P[0]*P[2]*P[4]==0)&(P[2]*P[4]*P[6]==0) if step==0 else (P[0]*P[2]*P[6]==0)&(P[0]*P[4]*P[6]==0)
            d=(m==1)&(B>=2)&(B<=6)&(A==1)&c; gone+=d.sum(); m=np.where(d,0,m).astype(np.uint8)
        if not gone: return m[1:-1,1:-1]
def strokes(sk,least=5):
    left={(int(x),int(y)) for y,x in zip(*np.where(sk))}; out=[]
    near=lambda p:[(p[0]+i,p[1]+j) for i,j in ((1,0),(0,1),(-1,0),(0,-1),(1,1),(-1,1),(1,-1),(-1,-1)) if (p[0]+i,p[1]+j) in left]
    while left:
        ends=[p for p in left if len(near(p))==1]; p=min(ends) if ends else min(left)
        line=[p]; left.discard(p)
        while near(p):
            p=near(p)[0]; line.append(p); left.discard(p)
        if len(line)>=least:
            c=cv2.approxPolyDP(np.int32(line)[:,None]*4,3.2,False)[:,0]/4+.5
            out.append([int(v) for v in np.round(c*2).ravel()])
    return out
def trace(im,crisp=False):
    """`crisp` is for black and white dogs: solid black patches on white, and no shading."""
    k=SIZE/max(im.shape[:2]); im=cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_AREA)
    a=cv2.GaussianBlur(im[:,:,3],(0,0),1.2)>127; a=clean(a,400); bgr=im[:,:,:3].copy()
    # stop the background bleeding in at the edge
    inner=cv2.erode(a.astype(np.uint8),np.ones((3,3)))
    bgr=cv2.inpaint(bgr,((inner==0)&(cv2.dilate(a.astype(np.uint8),np.ones((9,9)))>0)).astype(np.uint8),3,cv2.INPAINT_TELEA)
    L0=cv2.cvtColor(np.float32(bgr)/255,cv2.COLOR_BGR2LAB); L=L0[:,:,0]
    lo,hi=np.percentile(L[a],[1,98]); hi=max(hi,72 if hi>50 else hi+18); lo=min(lo,22)
    s=np.clip((L-lo)/(hi-lo),0,1); 
    # Bring out faces in very dark or very pale fur
    g=np.uint8(np.where(a,s,np.median(s[a]))*255); g=cv2.createCLAHE(2.2,(5,5)).apply(g)/255.
    s=.75*s+.25*g; L0[:,:,0]=s*92+6
    sm=L0.copy()
    for _ in range(4): sm=cv2.bilateralFilter(sm,13,18,7)
    px=sm[a]; crit=(cv2.TERM_CRITERIA_EPS+cv2.TERM_CRITERIA_MAX_ITER,30,.5); cv2.setRNGSeed(1)
    _,lb,ce=cv2.kmeans(px*np.float32([1,1.5,1.5]),5,None,crit,3,cv2.KMEANS_PP_CENTERS); ce=ce/np.float32([1,1.5,1.5])
    kind={}
    for i,(l,A,B) in enumerate(ce):
        c=np.hypot(A,B); hue=np.degrees(np.arctan2(B,A))
        if l<27: t=('black',3)
        elif c<11 or (B<4): t=('black',2) if l<40 else ('grey',2) if l<56 else ('grey',1) if l<71 else None
        elif l<40: t=('brown',3) if c>9 else ('black',2)
        elif l>84 or (l>76 and c<18): t=None
        elif hue<62 and c>17: t=('rust',3 if l<52 else 2)
        elif l<54: t=('brown',2)
        else: t=('tan',3 if l<66 else 2 if l<76 else 1)
        kind[i]=t
    hu=np.degrees(np.arctan2(sm[:,:,2],sm[:,:,1])); ch=np.hypot(sm[:,:,1],sm[:,:,2])
    extra={('red',2):(np.abs(hu-14)<26)&(ch>19)&(sm[:,:,0]>24),('blue',3):(np.abs(hu+80)<35)&(ch>20)&(sm[:,:,0]>12)}
    if extra[('red',2)].sum()>.07*a.sum(): extra[('red',2)][:]=False   # red all over is fur, not a collar
    extra={t:clean(cv2.medianBlur((m&a).astype(np.uint8),5)>0,60) for t,m in extra.items()}
    f=cv2.GaussianBlur(np.where(a,L0[:,:,0],50).astype(np.float32),(0,0),.9); w=a.astype(np.float32); G=lambda x,q:cv2.GaussianBlur(x,(0,0),q)
    near=G(f*w,6)/np.maximum(G(w,6),1e-3)
    shine=clean((f>near+13)&(inner>0),25)   # highlights in dark fur
    if crisp: kind={i:('black',3) if ce[i][0]<46 else None for i in kind}
    lm=np.zeros(a.shape,np.int32)-1; lm[a]=lb.ravel(); names=[t for t in dict.fromkeys(kind.values()) if t]; tones=[]
    for t in names:
        m=np.isin(lm,[i for i in kind if kind[i]==t]); m=cv2.medianBlur(m.astype(np.uint8),9)>0; m=clean(m&a&~(sum(extra.values()).astype(bool)&(not crisp)),110)
        if t[0]=='black' and not crisp: m=clean(m&~shine,60)
        r=rings(m,.9,14)
        if r: tones.append([t[0],t[1],*r])
    for t,m in ({} if crisp else extra).items():
        r=rings(m,.9,40)
        if r: tones.append([t[0],t[1],*r])
    # Dark details: darker than their surroundings. Fat ones are filled, thin ones are one stroke.
    solid=np.isin(lm,[i for i in kind if kind[i]==('black',3)])
    ink=clean((f<near-13)&(f<50)&(inner>0)&~solid,30)
    core=clean(cv2.distanceTransform(ink.astype(np.uint8),cv2.DIST_L2,3)>2.6,6); fat=cv2.dilate(core.astype(np.uint8),np.ones((3,3)))>0
    lines=strokes(thin(ink)&~fat,9)
    return {'w':a.shape[1]*2,'h':a.shape[0]*2,'outline':rings(a,1.1,300),'tones':tones,'ink':rings(fat,.6,8),'lines':[] if crisp else lines}

def load_model():
    import torch
    from torchvision.models.detection import maskrcnn_resnet50_fpn_v2, MaskRCNN_ResNet50_FPN_V2_Weights
    model=maskrcnn_resnet50_fpn_v2(weights=MaskRCNN_ResNet50_FPN_V2_Weights.DEFAULT,min_size=400,max_size=600).eval()
    def find(im):
        with torch.no_grad(): r=model([torch.from_numpy(im[:,:,::-1].copy()).permute(2,0,1).float()/255])[0]
        return [(int(l),float(s),b.tolist(),m[0].numpy()) for l,s,b,m in zip(r['labels'],r['scores'],r['boxes'],r['masks']) if s>.6]
    return find

PERSON,DOG=1,18
def cut_out(im,find,whole=True):
    """The one dog in a photo, on a see-through background. None if it is cropped, unclear or crowded."""
    k=900/max(im.shape[:2]); im=cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC); h,w=im.shape[:2]
    found=find(im); dogs=[f for f in found if f[0]==DOG]
    if not dogs: return None
    _,score,(x0,y0,x1,y1),p=dogs[0]
    if whole:
        if score<.9 or min(x0,y0,w-x1,h-y1)<7 or (x1-x0)*(y1-y0)<.12*w*h: return None
        if any(((f[3]>.5)&(p>.3)).sum()>.03*(p>.5).sum() for f in found if f is not dogs[0] and f[0] in (PERSON,DOG)): return None
    # The model gives a rough shape. Grabcut finds the real edge near it.
    g=np.full((h,w),cv2.GC_BGD,np.uint8); g[cv2.dilate((p>.2).astype(np.uint8),np.ones((25,25)))>0]=cv2.GC_PR_BGD
    g[p>.5]=cv2.GC_PR_FGD; g[cv2.erode((p>.6).astype(np.uint8),np.ones((13,13)))>0]=cv2.GC_FGD
    cv2.setRNGSeed(1); cv2.grabCut(im,g,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
    fg=((g==1)|(g==3)).astype(np.uint8); fg=cv2.morphologyEx(cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((5,5))),cv2.MORPH_CLOSE,np.ones((9,9)))
    n,lab,st,_=cv2.connectedComponentsWithStats(fg)
    if n<2: return None
    fg=lab==1+st[1:,4].argmax()
    if (fg&(p>.5)).sum()/(fg|(p>.5)).sum()<.8: return None
    ys,xs=np.where(fg); return np.dstack([im,fg.astype(np.uint8)*255])[ys.min():ys.max()+1,xs.min():xs.max()+1]

def cut_all():
    os.makedirs(CACHE+'masks',exist_ok=True); photos=json.load(open(CACHE+'photos.json')); find=None; kept=0
    for name in photos:
        base=CACHE+'masks/'+name[:-4]
        if os.path.exists(base+'.json'): continue
        im=cv2.imread(CACHE+'photos/'+name); find=find or load_model()
        dog=cut_out(im,find) if im is not None and min(im.shape[:2])>=200 else None
        if dog is not None: cv2.imwrite(base+'.png',dog); kept+=1
        open(base+'.json','w').write('{}')
    print(kept,'more dogs cut out, in',CACHE+'masks')

def cut_william(info):
    path=CACHE+'william.png'
    if not os.path.exists(path):
        im=cv2.imread(info['photo']); h,w=im.shape[:2]; x0,y0,x1,y1=[v/100 for v in info['crop']]
        cv2.imwrite(path,cut_out(im[int(y0*h):int(y1*h),int(x0*w):int(x1*w)],load_model(),whole=False))
    return path

def trace_all():
    chosen=json.load(open('tools/portraits/beach-dogs.json')); photos=json.load(open(CACHE+'photos.json')); dogs=[]
    def one(path,info,**more):
        d=trace(cv2.imread(path,cv2.IMREAD_UNCHANGED),info.get('crisp',False)); s=SIZE*2/100; spot=lambda p:[round(p[0]*s),round(p[1]*s)]
        if 'paint' in info: d['paint']=[[pen,shade,[v for p in ring for v in spot(p)]] for pen,shade,*ring in info['paint']]
        return {**more,**({'size':info['size']} if 'size' in info else {}),**d,'eyes':[spot(p) for p in info['eyes']],'nose':spot(info['nose'])}
    for name,info in chosen['dogs'].items():
        photo=photos[name+'.jpg']; dogs.append(one(CACHE+'masks/'+name+'.png',info,breed=photo['breed'],photo=photo['url'].split('/breeds/')[1]))
    dump=lambda d:json.dumps(d,separators=(',',':'))
    text='// Made by tools/trace_dogs.py. Do not edit by hand.\n// Photos: Dog CEO API, https://dog.ceo/dog-api/ (add each `photo` to https://images.dog.ceo/breeds/).\n'
    text+='export default {\n  william: '+dump(one(cut_william(chosen['william']),chosen['william']))+',\n  dogs: [\n    '+',\n    '.join(map(dump,dogs))+'\n  ]\n}\n'
    open('src/assets/beach-dogs.js','w',encoding='utf8',newline='\n').write(text); print('Saved src/assets/beach-dogs.js:',len(dogs),'dogs and William,',len(text)//1024,'KB')

if __name__=='__main__': {'cut':cut_all,'trace':trace_all}[sys.argv[1]]()
