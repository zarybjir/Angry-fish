# Zadání obrázků pro generátor

Celkem 17 obrázků. Zadání jsou anglicky, protože generátory podle anglického textu kreslí přesněji.
Hotové obrázky nahraj do této složky (`ryby/tools/obrazky/`) pod uvedenými názvy. Na GitHubu:
větev `grafika-zjednoduseni` → složka → *Add file* → *Upload files*. Formát PNG nebo JPG, co největší
rozlišení. Složka `tools/` se do APK nebalí; do hry jdou až zpracované obrázky.

Zpracování udělám já: odstraním purpurové pozadí, ořežu, zmenším a poskládám do atlasu.

## Jak generovat, aby obrázky ladily

1. Začni medvědem `medved.png`. Až se ti líbí, **přilož ho ke každému dalšímu zadání** a připiš
   na začátek: `Match the art style, outline and shading of the attached image exactly.`
   Bez toho bude každý obrázek v trochu jiném stylu.
2. Generuj v jednom chatu, ať si model drží styl.
3. Zkontroluj u každého obrázku:
   - pozadí je jednolitě purpurové (#FF00FF), bez přechodu a bez stínu pod postavou,
   - postavy jsou v jedné řadě a nedotýkají se,
   - ryby hledí doprava a jsou vidět přesně z boku,
   - v obrázku není text ani vodoznak.
   Když něco nesedí, vygeneruj znovu, neopravuj ručně.
4. Do zadání nepiš názvy existujících her. Hra má být původní a generátor by kopíroval jejich vzhled.

## Společné části (už jsou vložené v zadáních níže)

- **STYL:** Polished premium mobile game art. Hand-painted 2D cartoon illustration with a thick dark
  brown outline, smooth soft shading, a gentle highlight on top and a subtle rim light, rich saturated
  but not neon colors, simple readable shapes, charming and funny, no gore. Original character design.
- **POZADÍ:** Solid flat pure magenta background (#FF00FF), completely uniform, no gradient, no shadow
  on the background, no ground, no text, no watermark.

---

## Medvědi (4 obrázky, poměr 21:9)

Každý obrázek je pět výrazů téhož medvěda vedle sebe. Ve hře je medvěd koule, proto jen kulatá hlava.

### `medved.png`

```
A sprite sheet with 5 expressions of the same cartoon bear character, in one horizontal row, evenly spaced, identical size and position, not touching each other. The character is only a round head shaped like a ball (no body, no arms, no legs): the head is a nearly perfect circle with two small round ears on top, viewed from the front. An adult brown bear with medium brown fur, a cream-colored muzzle, a dark nose and soft rosy cheeks. Expressions from left to right: 1) calm and slightly smug, eyes open; 2) blinking, both eyes closed; 3) startled, eyes wide open, small round open mouth, raised eyebrows; 4) hurt, eyes squeezed shut like > <, wavy mouth; 5) laughing, happy closed curved eyes, wide open mouth. Only the face changes, everything else stays identical. Polished premium mobile game art. Hand-painted 2D cartoon illustration with a thick dark brown outline, smooth soft shading, a gentle highlight on top and a subtle rim light, rich saturated but not neon colors, simple readable shapes, charming and funny, no gore. Original character design. Solid flat pure magenta background (#FF00FF), completely uniform, no gradient, no shadow on the background, no ground, no text, no watermark. Wide 21:9 image.
```

### `medvide.png`, `kotlik.png`, `grizzly.png`

Stejné zadání jako `medved.png`, jen větu *An adult brown bear with medium brown fur, a cream-colored
muzzle, a dark nose and soft rosy cheeks.* nahraď:

- **medvide:** `A small cute bear cub with light warm brown fur, a little curl of fur on top of the head, extra big eyes, a cream-colored muzzle, a dark nose and soft rosy cheeks.`
- **kotlik:** `An adult brown bear with medium brown fur, a cream-colored muzzle and a dark nose, wearing an old dented grey metal cooking pot as a helmet with the pot's wire handle arching over the top; the pot covers the top of the head down to the eyebrows and the ears stick out below its rim.`
- **grizzly:** `A big tough grizzly bear with dark brown fur, a spiky tuft of fur on top of the head, thick heavy eyebrows, a cream-colored muzzle and a dark nose, no rosy cheeks.`

---

## Ryby (6 obrázků, poměr 16:9)

Dva snímky vedle sebe, liší se jen ocasem (ve hře se střídají a ryba se tím mrská).

### `pstruh.png`

```
A sprite sheet of the same cartoon fish character in 2 frames side by side, not touching, seen exactly from the side, facing right. Both frames are identical except the tail fin: in frame 1 the tail is bent slightly up, in frame 2 slightly down. A chubby trout with an oval body, a green back with a few dark spots, a pink stripe along the side and a cream belly. One big expressive eye with a determined look. Polished premium mobile game art. Hand-painted 2D cartoon illustration with a thick dark brown outline, smooth soft shading, a gentle highlight on top and a subtle rim light, rich saturated but not neon colors, simple readable shapes, charming and funny, no gore. Original character design. Solid flat pure magenta background (#FF00FF), completely uniform, no gradient, no shadow on the background, no ground, no text, no watermark. 16:9 image.
```

### `sardinka.png`, `stika.png`, `sumec.png`, `uhor.png`

Stejné zadání jako `pstruh.png`, jen větu *A chubby trout … a cream belly.* nahraď:

- **sardinka:** `A small slim sardine with a silver-blue back, a white belly and a thin dark line along the side.` (Ve hře se z jedné sardinky skládá hejno.)
- **stika:** `A long slender pike with an olive-green body covered in pale yellow spots, a pointed snout with a long jaw showing small white teeth, and a yellowish eye.`
- **sumec:** `A big heavy catfish with a dark slate-grey body, a pale grey belly, a wide flat head, a wide mouth and long whiskers (barbels), small eyes.`
- **uhor:** `A long eel with an olive-yellow body, a zigzag lightning-like pattern along the side and a long low fin along the back.`

### `ctverzubec.png` (tři snímky)

```
A sprite sheet of the same cartoon pufferfish character in 3 frames side by side, not touching, seen exactly from the side, facing right. A small round pufferfish with a golden yellow body, a cream belly, short spines and a tiny beak-like mouth, one big expressive eye. Frame 1: normal, tail bent slightly up. Frame 2: identical, tail bent slightly down. Frame 3: fully inflated into a big round spiky ball about twice the size, long spines sticking out all around, surprised eyes. Polished premium mobile game art. Hand-painted 2D cartoon illustration with a thick dark brown outline, smooth soft shading, a gentle highlight on top and a subtle rim light, rich saturated but not neon colors, simple readable shapes, charming and funny, no gore. Original character design. Solid flat pure magenta background (#FF00FF), completely uniform, no gradient, no shadow on the background, no ground, no text, no watermark. 16:9 image.
```

---

## Materiály bloků (3 obrázky, poměr 1:1)

Bloky mají šest různých tvarů, proto stačí textura. Obrys, zkosení hran a praskliny dokreslí hra.

### `led.png`, `drevo.png`, `kamen.png`

```
A seamless tileable square texture for a cartoon 2D game, viewed flat from the front, filling the whole image edge to edge, with no border, no outline, no frame and no shadow: MATERIAL. Hand-painted, soft and simple, not photorealistic, low detail so it still reads well when small. Square 1:1 image.
```

Místo `MATERIAL` doplň:

- **led:** `clear light-blue ice with a few soft white diagonal highlights and a few tiny bubbles`
- **drevo:** `warm honey-brown wood with gentle horizontal grain lines and one small knot`
- **kamen:** `grey stone with a subtle chiseled surface and a few faint darker spots`

---

## Pozadí (4 obrázky, poměr 21:9)

Čtyři vrstvy, které se při posunu kamery hýbou různou rychlostí. Hory, les a zem se opakují vodorovně,
proto mají mít levý a pravý okraj ve stejné výšce (drobný nesoulad dorovnám).

### `obloha.png`

```
A 2D game background showing only the sky, with no ground, no hills and no mountains: a soft blue sky gradient getting lighter toward the bottom, a warm sun in the upper right, and three or four big fluffy cartoon clouds. Calm and uncluttered. Polished premium mobile game art, hand-painted 2D cartoon illustration, smooth soft shading, no outlines. No text, no watermark. Wide 21:9 image.
```

### `hory.png`

```
A side view of a distant mountain range as a parallax layer for a 2D game background: hazy light-blue mountains with soft rounded peaks, filling only the bottom half of the image and reaching the bottom edge. Low contrast and atmospheric so foreground objects stand out. The left and right ends of the mountain range are at the same height so the image can repeat horizontally. Everything above the mountains is solid flat pure magenta (#FF00FF), completely uniform. Polished premium mobile game art, hand-painted 2D cartoon illustration, smooth soft shading, no outlines. No text, no watermark. Wide 21:9 image.
```

### `les.png`

```
A side view parallax layer for a 2D game background: gently rolling green hills with simple cartoon pine trees at two depths (smaller and lighter ones behind, larger ones in front), and a calm blue river running horizontally along the very bottom edge. The layer fills only the bottom 40 percent of the image. The left and right ends are at the same height so the image can repeat horizontally. Everything above the hills and trees is solid flat pure magenta (#FF00FF), completely uniform. Slightly softer and lighter than foreground art. Polished premium mobile game art, hand-painted 2D cartoon illustration, smooth soft shading. No text, no watermark. Wide 21:9 image.
```

### `zem.png`

```
A side view of a ground strip for a 2D game, seen exactly from the side: a bright green grass edge with small soft tufts along its top, then rich brown earth with a few small pebbles below it, filling the bottom 70 percent of the image down to the bottom edge. The top edge of the grass is perfectly horizontal. The left and right edges match so the image repeats seamlessly. Everything above the grass is solid flat pure magenta (#FF00FF), completely uniform. Polished premium mobile game art, hand-painted 2D cartoon illustration, smooth soft shading. No text, no watermark. Wide 21:9 image.
```

---

## Co zůstane kreslené kódem

Prut s navijákem (ohýbá se podle natažení), skalní plošiny (z textury kamene), praskliny, částice,
stopa letu, nabídky a HUD.
