from PIL import Image
from scipy import ndimage
import numpy as np
from pathlib import Path

root=Path("word-village/assets")
for n in range(1,11):
    path=root/f"레어_{n:02}.png"
    im=Image.open(path).convert("RGBA")
    arr=np.asarray(im).copy()
    alpha=arr[:,:,3]
    # Detect the actual connected illustration, ignoring leftover slices
    # from neighboring icons at the image sheet boundaries.
    mask=alpha>42
    labels,count=ndimage.label(mask,structure=np.ones((3,3),dtype=np.uint8))
    if count:
        counts=np.bincount(labels.ravel())
        counts[0]=0
        primary=int(np.argmax(counts))
        component=labels==primary
        # Preserve soft edge antialiasing, but discard detached artifacts.
        expanded=ndimage.binary_dilation(component,iterations=4)
        arr[~expanded,3]=0
        # Suppress stray edge pixels near the original sheet borders.
        ys,xs=np.where(component)
        if len(xs):
            x0,x1=max(0,int(xs.min())-5),min(arr.shape[1],int(xs.max())+6)
            y0,y1=max(0,int(ys.min())-5),min(arr.shape[0],int(ys.max())+6)
            arr[:y0,:,3]=0;arr[y1:,:,3]=0
            arr[:,:x0,3]=0;arr[:,x1:,3]=0
    cleaned=Image.fromarray(arr,"RGBA")
    bb=cleaned.getbbox()
    if not bb:
        raise RuntimeError(f"Empty art: {path}")
    art=cleaned.crop(bb)
    # Equal transparent square canvases prevent clipping at any display size.
    canvas=Image.new("RGBA",(512,512),(0,0,0,0))
    art.thumbnail((446,446),Image.Resampling.LANCZOS)
    canvas.alpha_composite(art,((512-art.width)//2,(512-art.height)//2))
    canvas.save(path,optimize=True)
    print(path, im.size, "->", canvas.size, "art", art.size)

# Trigger initial GitHub Actions asset repair.
