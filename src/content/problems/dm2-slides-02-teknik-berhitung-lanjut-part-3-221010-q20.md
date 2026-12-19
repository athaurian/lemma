---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q20"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 20
question_label: "Latihan (slide 35) (2)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q20.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Ada berapa cara untuk menyusun 4 bola yang diambil dari bola merah, biru, dan kuning yang masing-masing terdapat 3 buah jika:
- Urutan bola diperhatikan
- Urutan bola tidak diperhatikan

## Hint

Each color can contribute at most 3 balls. When order matters use the exponential generating function $\left(1+z+\frac{z^2}{2!}+\frac{z^3}{3!}\right)^3$ and multiply the coefficient of $z^4$ by $4!$. When order does not matter use the ordinary generating function $(1+z+z^2+z^3)^3$ and read the coefficient of $z^4$.

## Solution

Write a selection as $(r, b, y)$, the numbers of red, blue and yellow balls, with

$$r + b + y = 4, \qquad 0 \le r, b, y \le 3.$$

**Urutan diperhatikan (order matters).** Sequences of 4 balls are counted by the exponential generating function

$$\left(1 + z + \frac{z^2}{2!} + \frac{z^3}{3!}\right)^3.$$

The coefficient of $z^4$ collects the multisets of size 4 with no color used more than 3 times:

$$\underbrace{6 \cdot \frac{1}{3!\,1!\,0!}}_{(3,1,0)} + \underbrace{3 \cdot \frac{1}{2!\,2!\,0!}}_{(2,2,0)} + \underbrace{3 \cdot \frac{1}{2!\,1!\,1!}}_{(2,1,1)} = 1 + \frac{3}{4} + \frac{3}{2} = \frac{13}{4}.$$

Multiply by $4!$:

$$\frac{13}{4} \cdot 4! = 78.$$

Equivalently, there are $3^4 = 81$ sequences of 4 balls over the three colors, and subtracting the $3$ sequences made of four balls of one color leaves $78$.

**Urutan tidak diperhatikan (order does not matter).** Multisets are counted by the ordinary generating function

$$(1+z+z^2+z^3)^3,$$

and the coefficient of $z^4$ is the number of triples $(r,b,y)$ with sum 4 and each entry at most 3:

$$3\ (\text{from } (2,1,1)) + 3\ (\text{from } (2,2,0)) + 6\ (\text{from } (3,1,0)) = 12.$$

Equivalently, $\binom{4+2}{2} = 15$ triples sum to 4, minus the $3$ triples with an entry $4$, gives $12$.
