# Off the Rail – product photo prompts

Har shirt ki **2 photos** banani hain: ek **front** (saamne se) aur ek **side** (bazu wali side se).
Sab photos ek hi style mein honi chahiye, is liye har prompt mein neeche wala **STYLE** hissa zaroor saath lagayein.

---

## STYLE (har prompt ke aakhir mein ye lagayein)

```
Studio product photo, single t-shirt hanging on a slim dark wooden hanger,
hanger hook at the very top centre, shirt hanging naturally with soft real
fabric folds and gravity, plain seamless pale grey-white background (#EEF1F5),
soft even diffused studio lighting from the front-left, gentle soft shadow,
no person, no mannequin, no rail, no text, no watermark, sharp focus,
high detail fabric texture, photorealistic, vertical 4:5 frame, shirt centred
and filling about 80% of the frame height, same camera height and distance
for every shot.
```

## FRONT prompt (saamne se)

```
Front view, the t-shirt faces the camera straight on, both sleeves visible
and symmetric, collar and full chest visible. [SHIRT]. + STYLE
```

## SIDE prompt (bazu wali side se)

```
Side view, the hanger and t-shirt are turned 90 degrees so we see the shirt
edge-on from its sleeve side: a narrow tall silhouette, the sleeve folded
and hanging down over the shoulder, the body hanging straight and thin
below, a small part of the chest print may show at the edge, hanger seen
edge-on as a thin dark line under the hook. [SHIRT]. + STYLE
```

`[SHIRT]` ki jagah neeche se ek shirt ka description lagayein. Front aur side, dono mein **bilkul wohi** description.

---

## 10 shirts

| # | File name | [SHIRT] description |
|---|-----------|---------------------|
| 1 | `script-crew` | black cotton t-shirt with small white hand-lettered words across the chest |
| 2 | `studio-tee` | plain off-white heavyweight cotton t-shirt, no print |
| 3 | `heather-tee` | heather blue-grey marled slub cotton t-shirt, rolled sleeves |
| 4 | `burgundy-tee` | deep burgundy cotton t-shirt with a tiny embroidered logo on the left chest |
| 5 | `olive-tee` | washed olive green cotton t-shirt, slightly faded |
| 6 | `flame-tee` | black t-shirt with an orange abstract flame graphic near the bottom hem |
| 7 | `cloud-tee` | sky blue t-shirt with small white cloud prints scattered over it |
| 8 | `sun-tee` | sand coloured t-shirt with a large navy line drawing of a sun on the chest |
| 9 | `charcoal-tee` | charcoal grey heavyweight cotton t-shirt, plain |
| 10 | `palm-tee` | white t-shirt with an all-over blue palm leaf print |

---

## Photos kahan rakhni hain

Folder: `public/images/garments/`

Har shirt ke do naam:
- front: `studio-tee.png`
- side: `studio-tee-side.png`

PNG, JPG ya WebP, koi bhi chalega. Background hatana, size theek karna aur site par lagana main kar dunga.

## Tips

- Pehle sirf **ek shirt** (front + side) bana kar dekh lein. Achhi lage to wohi style baaki 9 ke liye rakhein.
- Agar side wali photo mein shirt saamne ki taraf ghoom jaye, to prompt mein ye add karein:
  `strict 90 degree profile view, the front of the shirt is NOT visible`.
- Kai tools mein "seed" ya "same style / reference image" ka option hota hai. Pehli achhi photo ko reference bana lein taake sab ek jaisi aayen.
