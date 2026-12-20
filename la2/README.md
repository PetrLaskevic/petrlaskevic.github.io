# Poznámky k LA2
Moje poznámky k přednášce Lineární algebra 2 (prof. Fiala, MFF UK), LS 2025/26

Snažil jsem se to psát co nejpodrobněji, abych usnadnil život dalším po mně. Cílem bylo, abych měl takový materiál, jaký bych si sám přál mít, kde jsou všechny kroky všech důkazů podrobně vysvětleny.

Proto pokud byste našli jakoukoli chybu, prosím [nahlašte mi to](https://github.com/PetrLaskevic/petrlaskevic.github.io/issues) (otevřením issue na GitHub). Podívám se na to :)

Struktura kopíruje pořadí videí na [stránkách](https://kam.mff.cuni.cz/~fiala/LA2/) prof. Fialy:
<details>
<summary>Zkopírovaný seznam jeho videí</summary>
<ol>
<li><b>Determinanty</b>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/112-determinanty.mp4">Determinanty, základní vlastnosti</a> (15:16, 59M)
<a href="https://kam.mff.cuni.cz/~fiala/LA2/113-determinanty.pdf">pouze prezentace</a>,*  <a href="https://kam.mff.cuni.cz/~fiala/LA2/112-determinanty-small.mp4">menší verze (12M)</a>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/121-linearita.mp4">Linearita, Laplaceův rozvoj</a> (15:09, 48M)
<a href="https://kam.mff.cuni.cz/~fiala/LA2/121-linearita.pdf">pouze prezentace</a>,*  <a href="https://kam.mff.cuni.cz/~fiala/LA2/121-linearita-small.mp4">menší verze (12M)</a>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/131-adjungovana.mp4">Adjungovaná matice, Cramerovo pravidlo</a> (17:08, 55M)
<a href="https://kam.mff.cuni.cz/~fiala/LA2/131-adjungovana.pdf">pouze prezentace</a>,*  <a href="https://kam.mff.cuni.cz/~fiala/LA2/131-adjungovana-small.mp4">menší verze (14M)</a>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/140-kostry.mp4">Počet koster grafu</a> (16:30, 50M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/140-kostry.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/140-kostry-small.mp4">menší verze (13M)</a>

</li><li><b>Polynomy</b>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/212-polynomy.mp4">Polynomy, Vandermondova matice, Lagrangeova interpolace</a> (23:39, 73M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/212-polynomy.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/212-polynomy-small.mp4">menší verze (19M)</a>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/koreny.gif">Animace k topologickému důkazu základní věty algebry</a>


</li><li><b>Vlastní čísla a vlastní vektory</b>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/311-vlastni_cisla.mp4">Vlastní čísla a vlastní vektory matic a zobrazení</a> (10:38, 50M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/311-vlastni_cisla.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/311-vlastni_cisla-small.mp4">menší verze (9M)</a>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/320-char_poly.mp4">Charakteristický mnohočlen</a> (19:39, 81M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/320-char_poly.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/320-char_poly-small.mp4">menší verze (17M)</a>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/331-CayleyHamilton.mp4">Cayleyova-Hamiltonova věta</a> (6:24, 36M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/331-CayleyHamilton.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/331-CayleyHamilton-small.mp4">menší verze (6M)</a>

</li><li><b>Diagonalizace</b>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/412-podobnost.mp4">Podobné matice, diagonalizace</a> (15:01, 64M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/412-podobnost.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/412-podobnost-small.mp4">menší verze (13M)</a> (opraveno pozorování na str. 5)
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/421-specialni_komplexni.mp4">Diagonalizovatelnost hermitovských matic</a> (16:29, 58M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/421-specialni_komplexni.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/421-specialni_komplexni-small.mp4">menší verze (14M)</a>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/431-Jordan.mp4">Jordanova normální forma</a> (27:05, 80M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/431-Jordan.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/431-Jordan-small.mp4">menší verze (22M)</a>
důkaz věty od pozice 8:30 je doplňující téma

</li><li><b>Skalární součin</b>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/510-skalarni_soucin.mp4">Skalární součin, norma, Cauchyova-Schwarzova nerovnost</a> (14:36, 90M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/510-skalarni_soucin.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/510-skalarni_soucin-small.mp4">menší verze (13M)</a>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/521-kolmost.mp4">Kolmost, ortonormální báze, Fourierovy koeficienty, isometrie</a> (19:38, 117M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/521-kolmost.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/521-kolmost-small.mp4">menší verze (18M)</a>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/532-ortonormalizace.mp4">Kolmá projekce, Gramova-Schmidtova ortonormalizace</a> (20:31, 84M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/532-ortonormalizace.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/532-ortonormalizace-small.mp4">menší verze (18M)</a> 
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/540-doplnek.mp4">Ortogonální doplněk</a> (11:51, 42M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/540-doplnek.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/540-doplnek-small.mp4">menší verze (10M)</a>

</li><li><b>Pozitivně definitní matice</b>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/613-pozitivne_definitni.mp4">Pozitivně definitní matice, Choleského rozklad</a> (18:47, 57M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/613-pozitivne_definitni.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/613-pozitivne_definitni-small.mp4">menší verze (15M)</a>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/621-charakterizace.mp4">Rekurentní a Sylvesterova podmínka</a> (6:47, 55M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/621-charakterizace.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/621-charakterizace-small.mp4">menší verze (7M)</a>

</li><li><b>Kvadratické a bilineární formy</b>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/712-formy.mp4">Kvadratické a bilineární formy, matice forem</a> (9:36, 48M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/712-formy.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/712-formy-small.mp4">menší verze (9M)</a>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/722-diagonalizace.mp4">Diagonalizace matic forem, zákon setrvačnosti</a> (24:16, 92M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/722-diagonalizace.pdf">pouze prezentace</a>,* <a href="https://kam.mff.cuni.cz/~fiala/LA2/722-diagonalizace-small.mp4">menší verze (21M)</a> 
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/730-kuzelosecky.mp4">Kuželosečky a kvadriky</a> (5:43, 20M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/730-kuzelosecky.pdf">pouze prezentace</a>, <a href="https://kam.mff.cuni.cz/~fiala/LA2/730-kuzelosecky-small.mp4">menší verze (5M)</a>

</li><li><b>Aplikace</b>
<br><a href="https://kam.mff.cuni.cz/~fiala/LA2/820-uhly.mp4">Přímky svírající stejný úhel</a> (5:31, 31M)
- <a href="https://kam.mff.cuni.cz/~fiala/LA2/820-uhly.pdf">pouze prezentace</a>, <a href="https://kam.mff.cuni.cz/~fiala/LA2/820-uhly-small.mp4">menší verze (5M)</a>
</li></ol>
</details>


## Formátování

> Takto značím citaci
- bullet point se obvykle vztahuje k obsahu nad ním (př obrázku)

<details>
<summary>
Tohle jde rozbalit kliknutím (detaily nečeho)
</summary>
Zde by byl další text
</details>

Pro optimální vykreslení vzorců číst na webu, nebo otevřít Preview ve VS Code.
(Zobrazení `.md` na Githubu nepodporuje všechny funkce KaTeX, které používám)

## Obsah

[Souhrn vět ke zkoušce (credits to kadlcak)](Souhrn.md)

1. [Determinanty](Determinanty.md)
2. [Polynomy](Polynomy.md)
3. [Vlastní čísla a vlastní vektory](Vlastni_cisla_a_vlastni_vektory.md)
4. [Diagonalizace](Diagonalizace.md)
5. [Skalární součin](Skalární_součin.md)
6. [Pozitivně definitní matice](Pozitivně_definitní_matice.md)
7. [Kvadratické a bilineární formy](Kvadratické_a_bilineární_formy.md)
8. [Přímky svírajicí stejný úhel](Přímky_svírající_stejný_úhel.md)