---
id: "calc2-quiz-05-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 5 Kalkulus 2 - Sistem Koordinat Polar (Paket A dan B)"
paper_slug: "calc2-quiz-05"
question_number: 2
question_label: "A-2"
points: 30
language: "id"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 3)"
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 3)"
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 5 Paket A.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Academic year and term are not printed on the sheet, which is dated 17 April 2026."
  - "Final answers were cross-checked with SymPy."
---

## Problem

2. [30 poin] Diberikan persamaan kurva dalam koordinat polar

$$r = \frac{6}{2-\cos\theta}$$

a. Ubah persamaan ke dalam bentuk kartesian

b. Tentukan jenis kurva yang dihasilkan

c. Tentukan nilai eksentrisitas kurva tersebut

## Hint

Multiply by $2-\cos\theta$, substitute $x = r\cos\theta$ and $r^{2} = x^{2}+y^{2}$, then square to eliminate $r$. Complete the square to identify the conic, and use $e = \frac{c}{a}$ with $c = \sqrt{a^{2}-b^{2}}$.

## Solution

**(a)** Multiplying both sides by the denominator,

$$r(2-\cos\theta) = 6 \Rightarrow 2r - r\cos\theta = 6 \Rightarrow 2r - x = 6 \Rightarrow r = \frac{6+x}{2}.$$

Using $x = r\cos\theta$ and $r^{2} = x^{2}+y^{2}$ and squaring,

$$x^{2}+y^{2} = \left(\frac{6+x}{2}\right)^{2} = \frac{x^{2}+12x+36}{4},$$

$$4x^{2}+4y^{2} = x^{2}+12x+36 \Rightarrow 3x^{2}+4y^{2}-12x-36 = 0.$$

**(b)** Completing the square,

$$3(x^{2}-4x)+4y^{2} = 36 \Rightarrow 3(x^{2}-4x+4)+4y^{2} = 36+12 \Rightarrow 3(x-2)^{2}+4y^{2} = 48,$$

$$\frac{(x-2)^{2}}{16}+\frac{y^{2}}{12} = 1.$$

The curve is an ellipse.

**(c)** Here $a^{2} = 16$ and $b^{2} = 12$, so $c = \sqrt{a^{2}-b^{2}} = \sqrt{16-12} = 2$ and

$$e = \frac{c}{a} = \frac{2}{4} = \frac{1}{2}.$$

## Rubric Notes

Official solution (from the source PDF, math in KaTeX):

**Konversi ke bentuk kartesian**

$$r = \frac{6}{2-\cos\theta}$$

$$r(2-\cos\theta) = 6$$

$$2r - r\cos\theta = 6$$

Gunakan identitas dasar koordinat polar

$$x = r\cos\theta$$

$$r^{2} = x^{2}+y^{2}$$

Subsitutsi didapat

$$2r - x = 6 \iff r = \frac{6+x}{2}$$

Kemudian kuadratkan kedua ruas untuk menghilangkan $r$

$$r^{2} = \left(\frac{6+x}{2}\right)^{2}$$

$$x^{2}+y^{2} = \frac{x^{2}+12x+36}{4}$$

$$3x^{2}+4y^{2}-12x-36 = 0$$

**Identifikasi jenis kurva**

Untuk mengidentifikasi jenis kurva kita perlu mengubahnya ke bentuk standard, kita bisa melakukan ini dengan melakukan ke bentuk kuadrat sempurna terlebih dahulu

$$3x^{2}+4y^{2}-12x-36 = 0$$

$$3(x^{2}-4x)+4y^{2} = 36$$

$$3(x^{2}-4x+4)+4y^{2} = 36+12$$

$$3(x-2)^{2}+4y^{2} = 48$$

Pindahkan konstan dan bagi dengan $48$ didapat

$$\frac{(x-2)^{2}}{16}+\frac{y^{2}}{12} = 1$$

Berdasarkan bentuk persamaannya, ini adalah sebuah elips

**Eksentrisitas**

Eksentrisitas elips berbentuk

$$\frac{(x-h)^{2}}{a^{2}}+\frac{(y-k)^{2}}{b^{2}} = 1$$

dihitung sebagai berikut

$$e = \frac{c}{a}, \text{ dimana } c = \sqrt{a^{2}-b^{2}}$$

Maka eksentrisitas elips diatas adalah

$$e = \frac{\sqrt{16-12}}{4} = \frac{1}{2}$$

$$e = \frac{1}{2}$$
