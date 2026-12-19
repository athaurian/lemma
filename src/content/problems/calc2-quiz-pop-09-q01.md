---
id: "calc2-quiz-pop-09-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 9 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-09"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-09-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 9.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Kalkulus 2, Genap 2022/2023'."
  - "The formulas are embedded as images in the source PDF and were read from high-resolution page renders."
---

## Problem

Untuk soal nomor 1 dan 2 mahasiswa yang memiliki NPM dengan digit ke-9 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-9 genap mengerjakan bagian b.

**1.** Tentukan semua titik kritis (bila ada) dari fungsi berikut, dan tentukan jenisnya apakah merupakan maksimal lokal, minimal lokal, atau titik pelana (saddle):

**a.** $f(x,y) = x^{6} + y^{3} + 6x - 12y + 7$

**b.** $f(x,y) = x^{3} + 2xy - 6x - 4y^{2} + 2$

## Hint

Set both partial derivatives equal to zero, then test every critical point with the second-derivative (Hessian) criterion $D = f_{xx}f_{yy} - f_{xy}^{2}$: $D > 0$ with $f_{xx} > 0$ is a local minimum, $D > 0$ with $f_{xx} < 0$ is a local maximum, and $D < 0$ is a saddle point.

## Solution

**Part a.** The partial derivatives are $f_x = 6x^5 + 6$ and $f_y = 3y^2 - 12$. Setting $f_x = 0$ gives $x^5 = -1$, which means $x = -1$. Setting $f_y = 0$ gives $y^2 = 4$, which means $y = \pm 2$. The critical points are $(-1, 2)$ and $(-1, -2)$.

The second derivatives are $f_{xx} = 30x^4$, $f_{xy} = 0$ and $f_{yy} = 6y$, giving $D = f_{xx}f_{yy} - f_{xy}^2 = 180x^4y$.

- At $(-1, 2)$: $D = 360 > 0$ and $f_{xx} = 30 > 0$, a **local minimum**.
- At $(-1, -2)$: $D = -360 < 0$, a **saddle point**.

**Part b.** The partial derivatives are $f_x = 3x^2 + 2y - 6$ and $f_y = 2x - 8y$. From $f_y = 0$ we get $x = 4y$. Substituting into $f_x = 0$:

$$3(4y)^2 + 2y - 6 = 48y^2 + 2y - 6 = 0 \iff 24y^2 + y - 3 = 0,$$

which gives $y = \dfrac{-1 \pm \sqrt{1 + 288}}{48} = \dfrac{-1 \pm 17}{48}$, that is $y = \dfrac{1}{3}$ or $y = -\dfrac{3}{8}$. With $x = 4y$ the critical points are $\left(\dfrac{4}{3}, \dfrac{1}{3}\right)$ and $\left(-\dfrac{3}{2}, -\dfrac{3}{8}\right)$.

Here $f_{xx} = 6x$, $f_{xy} = 2$ and $f_{yy} = -8$, giving $D = -48x - 4$.

- At $\left(\dfrac{4}{3}, \dfrac{1}{3}\right)$: $D = -68 < 0$, a **saddle point**.
- At $\left(-\dfrac{3}{2}, -\dfrac{3}{8}\right)$: $D = 68 > 0$ and $f_{xx} = -9 < 0$, a **local maximum**.
