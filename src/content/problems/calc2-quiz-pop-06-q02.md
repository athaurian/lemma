---
id: "calc2-quiz-pop-06-q02"
course: "calc2"
academic_year: "2021/2022"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 6 Kalkulus 2 (2021/2022)"
paper_slug: "calc2-quiz-pop-06"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-06-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 6.pdf (p. 1)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part (a) and part (b). Both are transcribed in this entry, following calc2-quiz-pop-02."
  - "The page header prints 2021/2022 while the date line reads JUMAT, 17 MARET 2023. The academic year is transcribed as printed and the term is Even."
  - "The paper prints no point weights and no answer key, so the solutions are self-derived and cross-checked with a SymPy script."
  - "The source prints no figure. Each sketch is a monochrome TikZ redrawing built from the computed elements."
---

## Problem

Untuk setiap nomor soal $n$ hitunglah $d = 10 - (n \bmod 3)$ dan lihat digit ke-$d$ dari NPM Anda. Jika digit ke-$d$ tersebut genap kerjakanlah soal (a), jika ganjil kerjakan soal (b) pada nomor tersebut.

(2) Buatlah sketsa hyperbola berikut. Tunjukkan titik fokus, titik puncak dan garis asymptote-nya.

(a) $x^{2} - 4y^{2} + 6x - 16y + 13 = 0$

(b) $x^{2} - 16y^{2} - 4x + 32y - 59 = 0$

## Hint

Complete the square to reach $\frac{(y-k)^{2}}{a^{2}} - \frac{(x-h)^{2}}{b^{2}} = 1$ or its horizontal counterpart. The center is $(h,k)$, $c = \sqrt{a^{2} + b^{2}}$ gives the foci, and the asymptotes are the diagonals of the central rectangle with sides $2a$ and $2b$.

## Solution

**Part (a).** Group the terms and complete the square:

$$\left(x^{2} + 6x\right) - 4\left(y^{2} + 4y\right) = -13$$

$$\left(x+3\right)^{2} - 9 - 4\left[\left(y+2\right)^{2} - 4\right] = -13$$

$$\left(x+3\right)^{2} - 4\left(y+2\right)^{2} = -20$$

$$\frac{\left(y+2\right)^{2}}{5} - \frac{\left(x+3\right)^{2}}{20} = 1$$

The center is $(-3,-2)$ and the transverse axis is vertical with $a = \sqrt{5}$ and $b = \sqrt{20} = 2\sqrt{5}$. Then $c = \sqrt{a^{2} + b^{2}} = \sqrt{25} = 5$.

- Vertices (titik puncak): $\left(-3, -2 \pm \sqrt{5}\right)$
- Foci: $\left(-3, -2 \pm 5\right)$, that is $(-3,3)$ and $(-3,-7)$
- Asymptotes: $\frac{y+2}{\sqrt{5}} = \pm\frac{x+3}{2\sqrt{5}}$, that is $y = \frac{x-1}{2}$ and $y = -\frac{x+7}{2}$

To sketch it, draw the central rectangle spanning $2b = 4\sqrt{5}$ horizontally and $2a = 2\sqrt{5}$ vertically around $(-3,-2)$, draw both diagonals as the asymptotes, and trace the two branches opening up and down through the vertices.

![Hyperbola x^2 - 4y^2 + 6x - 16y + 13 = 0 with center C(-3,-2), vertices V1, V2, foci F1(-3,3), F2(-3,-7), and dashed asymptotes](/diagrams/calc2-quiz-pop-06-q02-fig1.svg)

**Part (b).** Complete the square:

$$\left(x^{2} - 4x\right) - 16\left(y^{2} - 2y\right) = 59$$

$$\left(x-2\right)^{2} - 4 - 16\left[\left(y-1\right)^{2} - 1\right] = 59$$

$$\left(x-2\right)^{2} - 16\left(y-1\right)^{2} = 47$$

$$\frac{\left(x-2\right)^{2}}{47} - \frac{\left(y-1\right)^{2}}{47/16} = 1$$

The center is $(2,1)$ and the transverse axis is horizontal with $a = \sqrt{47}$ and $b = \frac{\sqrt{47}}{4}$. Then $c = \sqrt{a^{2} + b^{2}} = \sqrt{47 + \frac{47}{16}} = \frac{\sqrt{799}}{4}$.

- Vertices (titik puncak): $\left(2 \pm \sqrt{47}, 1\right)$
- Foci: $\left(2 \pm \frac{\sqrt{799}}{4}, 1\right)$
- Asymptotes: $y - 1 = \pm\frac{1}{4}\left(x - 2\right)$, that is $y = \frac{x+2}{4}$ and $y = \frac{6-x}{4}$

To sketch it, draw the central rectangle spanning $2a = 2\sqrt{47}$ horizontally and $2b = \frac{\sqrt{47}}{2}$ vertically around $(2,1)$, draw both diagonals as the asymptotes, and trace the two branches opening left and right through the vertices.

![Hyperbola x^2 - 16y^2 - 4x + 32y - 59 = 0 with center C(2,1), vertices V1, V2, foci F1, F2, and dashed asymptotes](/diagrams/calc2-quiz-pop-06-q02-fig2.svg)
