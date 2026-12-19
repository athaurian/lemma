---
id: "calc2-quiz-pop-09-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 9 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-09"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-09-q02.py"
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

**2.** Tentukan nilai minimum fungsi $f$ dengan kendala $g(x,y,z) = 0$ berikut:

**a.** $f(x,y,z) = -2x + 4y + 3z$, $g(x,y,z) = x^{2} + 2y^{2} - 3z$

**b.** $f(x,y,z) = x^{2} + y^{2} + z^{2}$, $g(x,y,z) = 2x - y - 3z + 14$

## Hint

Use Lagrange multipliers: solve $\nabla f = \lambda \nabla g$ together with the constraint $g = 0$. For part a, the constraint can also be solved for $z$ and the objective completed to a sum of squares. For part b, Cauchy-Schwarz bounds $f$ below.

## Solution

**Part a.** The Lagrange system is

$$-2 = 2\lambda x, \qquad 4 = 4\lambda y, \qquad 3 = -3\lambda.$$

The third equation gives $\lambda = -1$, and the first two give $x = 1$ and $y = -1$. The constraint $x^2 + 2y^2 - 3z = 0$ gives $z = \dfrac{1 + 2}{3} = 1$. The only stationary point is $(1, -1, 1)$ with

$$f(1, -1, 1) = -2 - 4 + 3 = -3.$$

This is indeed the minimum. On the constraint $z = \dfrac{x^2 + 2y^2}{3}$ the objective becomes

$$f = -2x + 4y + x^2 + 2y^2 = (x-1)^2 + 2(y+1)^2 - 3 \ge -3.$$

**Part b.** The Lagrange system is $2x = 2\lambda$, $2y = -\lambda$ and $2z = -3\lambda$, which gives $x = \lambda$, $y = -\dfrac{\lambda}{2}$ and $z = -\dfrac{3\lambda}{2}$. Substituting into $2x - y - 3z + 14 = 0$:

$$2\lambda + \frac{\lambda}{2} + \frac{9\lambda}{2} + 14 = 7\lambda + 14 = 0,$$

which gives $\lambda = -2$, and the stationary point is $(-2, 1, 3)$, where $f = 4 + 1 + 9 = 14$.

To confirm it is the minimum, apply Cauchy-Schwarz:

$$(2x - y - 3z)^2 \le \left(2^2 + (-1)^2 + (-3)^2\right)\left(x^2 + y^2 + z^2\right) = 14f.$$

On the constraint $2x - y - 3z = -14$ we get $196 \le 14f$, that is $f \ge 14$, with equality exactly at $(x,y,z) = -1 \cdot (2, -1, -3) = (-2, 1, 3)$.
