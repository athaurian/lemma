---
id: "calc2-quiz-pop-06-q03"
course: "calc2"
academic_year: "2021/2022"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 6 Kalkulus 2 (2021/2022)"
paper_slug: "calc2-quiz-pop-06"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-06-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 6.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part (a) and part (b). Both are transcribed in this entry, following calc2-quiz-pop-02."
  - "The page header prints 2021/2022 while the date line reads JUMAT, 17 MARET 2023. The academic year is transcribed as printed and the term is Even."
  - "The paper prints no point weights and no answer key. The solutions are self-derived and cross-checked with a SymPy script."
---

## Problem

Untuk setiap nomor soal $n$ hitunglah $d = 10 - (n \bmod 3)$ dan lihat digit ke-$d$ dari NPM Anda. Jika digit ke-$d$ tersebut genap kerjakanlah soal (a), jika ganjil kerjakan soal (b) pada nomor tersebut.

(3) Misalkan $\theta$ adalah sudut rotasi untuk menghilangkan $xy$ pada persamaan berikut. Carilah nilai $\cot 2\theta$.

(a) $4x^{2} - 7xy = 4y^{2} - 5x - 15$

(b) $x^{2} - 2\sqrt{3}xy + 3y^{2} - 16\sqrt{3}x - 16y = 0$

## Hint

Move every term to one side to read off $A$, $B$ and $C$ from $Ax^{2} + Bxy + Cy^{2} + Dx + Ey + F = 0$. A rotation by $\theta$ removes the cross term exactly when $\cot 2\theta = \frac{A - C}{B}$.

## Solution

Write the equation as $Ax^{2} + Bxy + Cy^{2} + Dx + Ey + F = 0$. Under the rotation $x = u\cos\theta - v\sin\theta$, $y = u\sin\theta + v\cos\theta$, the cross term becomes $B'uv$ with

$$B' = B\cos 2\theta + \left(C - A\right)\sin 2\theta.$$

Setting $B' = 0$ gives $B\cos 2\theta = \left(A - C\right)\sin 2\theta$, which means

$$\cot 2\theta = \frac{A - C}{B}.$$

**Part (a).** Moving everything to the left side gives $4x^{2} - 7xy - 4y^{2} + 5x + 15 = 0$, with $A = 4$, $B = -7$ and $C = -4$. Therefore

$$\cot 2\theta = \frac{4 - (-4)}{-7} = -\frac{8}{7}.$$

Because the value is negative, $2\theta$ lies in the second quadrant and $45^\circ < \theta < 90^\circ$.

**Part (b).** Here $A = 1$, $B = -2\sqrt{3}$ and $C = 3$. Therefore

$$\cot 2\theta = \frac{1 - 3}{-2\sqrt{3}} = \frac{-2}{-2\sqrt{3}} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}.$$

Since $\cot 2\theta = \frac{\sqrt{3}}{3}$ means $2\theta = 60^\circ$, this case has $\theta = 30^\circ$.
