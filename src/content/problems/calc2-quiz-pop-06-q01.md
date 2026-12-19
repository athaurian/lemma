---
id: "calc2-quiz-pop-06-q01"
course: "calc2"
academic_year: "2021/2022"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 6 Kalkulus 2 (2021/2022)"
paper_slug: "calc2-quiz-pop-06"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-06-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 6.pdf (p. 1)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part (a) and part (b). Both are transcribed in this entry, following calc2-quiz-pop-02."
  - "The page header prints 2021/2022 while the date line reads JUMAT, 17 MARET 2023. The academic year is transcribed as printed and the term is Even."
  - "The paper prints no point weights and no answer key. The solutions are self-derived and cross-checked with a SymPy script."
  - "The source prints no figure. Each sketch is a monochrome TikZ redrawing built from the computed elements."
---

## Problem

Untuk setiap nomor soal $n$ hitunglah $d = 10 - (n \bmod 3)$ dan lihat digit ke-$d$ dari NPM Anda. Jika digit ke-$d$ tersebut genap kerjakanlah soal (a), jika ganjil kerjakan soal (b) pada nomor tersebut.

(1) Buatlah sketsa elips berikut. Tunjukkan titik pusat, titik puncak dan titik fokusnya.

(a) $x^{2} + 4y^{2} + 6x - 16y + 13 = 0$

(b) $4x^{2} + y^{2} + 16x - 4y - 40 = 0$

## Hint

Complete the square in $x$ and in $y$ to reach the standard form $\frac{(x-h)^{2}}{a^{2}} + \frac{(y-k)^{2}}{b^{2}} = 1$. The center is $(h,k)$, the larger denominator marks the major axis, and the foci sit $c = \sqrt{a^{2} - b^{2}}$ from the center along that axis.

## Solution

**Part (a).** Group the terms and complete the square:

$$x^{2} + 6x + 4\left(y^{2} - 4y\right) = -13$$

$$\left(x+3\right)^{2} - 9 + 4\left[\left(y-2\right)^{2} - 4\right] = -13$$

$$\left(x+3\right)^{2} + 4\left(y-2\right)^{2} = 12$$

$$\frac{\left(x+3\right)^{2}}{12} + \frac{\left(y-2\right)^{2}}{3} = 1$$

The center is $(-3,2)$. The larger denominator is under $x$, so the major axis is horizontal with $a = \sqrt{12} = 2\sqrt{3}$ and $b = \sqrt{3}$. Then $c = \sqrt{a^{2} - b^{2}} = \sqrt{9} = 3$.

- Vertices (titik puncak): $\left(-3 \pm 2\sqrt{3}, 2\right)$
- Covertices: $\left(-3, 2 \pm \sqrt{3}\right)$
- Foci: $\left(-3 \pm 3, 2\right)$, that is $(-6,2)$ and $(0,2)$

To sketch it, mark the center $(-3,2)$, step $2\sqrt{3} \approx 3.46$ left and right and $\sqrt{3} \approx 1.73$ up and down, draw the ellipse through those four points, and place both foci at $(-6,2)$ and $(0,2)$ inside it.

![Ellipse x^2 + 4y^2 + 6x - 16y + 13 = 0 with center C(-3,2), vertices V1, V2, and foci F1(-6,2), F2(0,2)](/diagrams/calc2-quiz-pop-06-q01-fig1.svg)

**Part (b).** Complete the square in the same way:

$$4\left(x^{2} + 4x\right) + \left(y^{2} - 4y\right) = 40$$

$$4\left[\left(x+2\right)^{2} - 4\right] + \left[\left(y-2\right)^{2} - 4\right] = 40$$

$$4\left(x+2\right)^{2} + \left(y-2\right)^{2} = 60$$

$$\frac{\left(x+2\right)^{2}}{15} + \frac{\left(y-2\right)^{2}}{60} = 1$$

The center is $(-2,2)$. The larger denominator is under $y$, so the major axis is vertical with $a = \sqrt{60} = 2\sqrt{15}$ and $b = \sqrt{15}$. Then $c = \sqrt{a^{2} - b^{2}} = \sqrt{45} = 3\sqrt{5}$.

- Vertices (titik puncak): $\left(-2, 2 \pm 2\sqrt{15}\right)$
- Covertices: $\left(-2 \pm \sqrt{15}, 2\right)$
- Foci: $\left(-2, 2 \pm 3\sqrt{5}\right)$

To sketch it, mark the center $(-2,2)$, step $\sqrt{15} \approx 3.87$ left and right and $2\sqrt{15} \approx 7.75$ up and down, draw the tall ellipse, and place both foci on the vertical axis at $(-2, 2 + 3\sqrt{5})$ and $(-2, 2 - 3\sqrt{5})$.

![Ellipse 4x^2 + y^2 + 16x - 4y - 40 = 0 with center C(-2,2), vertical major axis, vertices V1, V2, and foci F1, F2](/diagrams/calc2-quiz-pop-06-q01-fig2.svg)
