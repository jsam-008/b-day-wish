from PIL import Image, ImageOps, ImageEnhance, ImageDraw, ImageFont
src = Image.open("assets/source-portrait.webp").convert("RGBA")
alpha = src.getchannel("A")
bbox = alpha.getbbox()
if bbox:
    src = src.crop(bbox)
src.thumbnail((520,700), Image.Resampling.LANCZOS)
gray = ImageEnhance.Contrast(ImageOps.grayscale(src.convert("RGB"))).enhance(1.35)
alpha = src.getchannel("A")
cw, ch = 8, 11
cols, rows = gray.width//cw, gray.height//ch
font = ImageFont.truetype("DejaVuSansMono.ttf", 9)
out = Image.new("RGBA",(cols*cw,rows*ch),(0,0,0,0))
d = ImageDraw.Draw(out)
chars = " .,:;i1tfLCG08@#$%&"
colors = [(243,191,76,235),(214,194,230,225),(169,143,190,220),(107,88,124,230)]
for y in range(rows):
    for x in range(cols):
        box = (x*cw,y*ch,(x+1)*cw,(y+1)*ch)
        v = gray.crop(box).resize((1,1)).getpixel((0,0))
        a = alpha.crop(box).resize((1,1)).getpixel((0,0))
        if a < 25: continue
        glyph = chars[int((255-v)/255*(len(chars)-1))]
        if glyph != " ":
            d.text((x*cw,y*ch-1),glyph,font=font,fill=colors[min(3,int(v/64))])
out.save("assets/her-code-portrait.png")
print("Saved assets/her-code-portrait.png")
