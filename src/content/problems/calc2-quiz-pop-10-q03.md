---
id: "calc2-quiz-pop-10-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 10 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-10"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-10-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 10.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Genap 2022/2023'."
  - "The formulas are embedded as images in the source PDF and were read from high-resolution page renders."
---

## Problem

Untuk soal nomor 3, mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

Hitunglah

$$\iiint_{S} f(x,y,z)\, dV$$

dengan fungsi $f$ dan himpunan $S$ dedefinisikan di bawah ini.

**(a)** $f(x,y,z) = 4x$

$S$ adalah himpunan titik - titik di dalam tetrahedron yang dibentuk dari bidang - bidang koordinat dan bidang $8x + 4y + 2z - 24 = 0$.

**(b)** $f(x,y,z) = 4y$

$S$ adalah himpunan titik - titik di dalam tetrahedron yang dibentuk dari bidang - bidang koordinat dan bidang $27x + 9y + 3z - 27 = 0$.

## Hint

Rewrite each plane in intercept form to read off the tetrahedron's vertices, then set up an iterated integral with $z$ innermost. The volume and the centroid $(a/4, b/4, c/4)$ of a tetrahedron with intercepts $a, b, c$ give a fast cross-check.

## Solution

**Part (a).** Dividing $8x+4y+2z=24$ by $24$,

$$\frac{x}{3} + \frac{y}{6} + \frac{z}{12} = 1,$$

so $S$ has vertices $(0,0,0)$, $(3,0,0)$, $(0,6,0)$, $(0,0,12)$ and

$$\iiint_{S} 4x\,dV = \int_{0}^{3}\int_{0}^{6-2x}\int_{0}^{12-4x-2y} 4x\,dz\,dy\,dx.$$

The inner integral contributes $4x(12-4x-2y)$, and

$$\int_{0}^{6-2x} (12-4x-2y)\,dy = (6-2x)^{2} = 4(3-x)^{2},$$

so

$$\iiint_{S} 4x\,dV = 16\int_{0}^{3} x(3-x)^{2}\,dx = 16\int_{0}^{3} (9x - 6x^{2} + x^{3})\,dx = 16\left(\frac{81}{2} - 54 + \frac{81}{4}\right) = 16\cdot\frac{27}{4} = 108.$$

Cross-check: the volume is $\frac{1}{6}\cdot 3\cdot 6\cdot 12 = 36$ and the centroid has $\bar{x} = \frac{3}{4}$, so $4\iiint x\,dV = 4\cdot\frac{3}{4}\cdot 36 = 108$.

**Part (b).** Dividing $27x+9y+3z=27$ by $27$,

$$x + \frac{y}{3} + \frac{z}{9} = 1,$$

so $S$ has vertices $(0,0,0)$, $(1,0,0)$, $(0,3,0)$, $(0,0,9)$ and

$$\iiint_{S} 4y\,dV = \int_{0}^{1}\int_{0}^{3-3x}\int_{0}^{9-9x-3y} 4y\,dz\,dy\,dx = 4\int_{0}^{1}\int_{0}^{3-3x} y(9-9x-3y)\,dy\,dx.$$

With $T = 3-3x$ we have $9-9x-3y = 3(T-y)$, hence

$$\int_{0}^{T} 3y(T-y)\,dy = 3\left(\frac{T^{3}}{2} - \frac{T^{3}}{3}\right) = \frac{T^{3}}{2} = \frac{27(1-x)^{3}}{2},$$

and

$$\iiint_{S} 4y\,dV = 4\int_{0}^{1} \frac{27(1-x)^{3}}{2}\,dx = 54\left[-\frac{(1-x)^{4}}{4}\right]_{0}^{1} = \frac{54}{4} = \frac{27}{2}.$$

Cross-check: the volume is $\frac{1}{6}\cdot 1\cdot 3\cdot 9 = \frac{9}{2}$ and the centroid has $\bar{y} = \frac{3}{4}$, so $4\iiint y\,dV = 4\cdot\frac{3}{4}\cdot\frac{9}{2} = \frac{27}{2}$.