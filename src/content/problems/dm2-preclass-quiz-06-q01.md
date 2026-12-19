---
id: "dm2-preclass-quiz-06-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 06 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-06"
question_number: 1
question_label: "1"
points: 15
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "4"
  - "2"
  - "4"
  - "2"
  - "4"
  - "2"
  - "2"
  - "2"
  - "2.33"
  - "0.67"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 06_ Attempt review.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (15.00/15.00)."
  - "The source PDF draws every formula as vector outlines with no text layer. Formulas were transcribed from 200-300 DPI page renders and cross-checked against the span dump."
  - "The attempt's submitted values inside the answer boxes were replaced by [Blank] placeholders, and the accepted values are recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Misalkan diberikan sebuah bentuk tertutup fungsi pembangkit yang merepresentasikan suatu barisan sebagai berikut.

$$
G(z) = \frac{8z+3}{(1-2z)(1+4z)}.
$$

Gunakan partial fraction decomposition untuk menentukan nilai $A$ dan $B$ sedemikian hingga

$$
\frac{8z+3}{(1-2z)(1+4z)} = \frac{A}{1-2z} + \frac{B}{1+4z}
$$

dengan mengikuti langkah-langkah berikut.

- Menyamakan penyebut kedua ruas sehingga diperoleh:

  $$
  8z + 3 = A \cdot (1 + [Blank]\, z) + B \cdot (1 - [Blank]\, z)
  $$

- Kelompokkan berdasarkan variabel $z$ menjadi:

  $$
  8z + 3 = ([Blank]\, A - [Blank]\, B)z + (A + B)
  $$

- Dengan demikian diperoleh:

  - $[Blank]\, A - [Blank]\, B = 8$ ................... (i)
  - $A + B = 3$ atau dapat dituliskan menjadi $[Blank]\, A + [Blank]\, B = 6$ ................... (ii)

Menjumlahkan (i) dan (ii) diperoleh nilai $A = [Blank]$ dan $B = [Blank]$ (Lakukan pembulatan hingga maksimal 2 digit di belakang koma. Contoh: 3.33333 menjadi 3.33, 4.55555 menjadi 4.56, dan 3.5 menjadi 3.5).

## Hint

Clear the denominators and match coefficients. This gives a linear system in $A$ and $B$, and each value is then rounded to at most two decimals.

## Solution

Multiplying both sides of the decomposition by $(1-2z)(1+4z)$ gives

$$
8z+3 = A(1+4z) + B(1-2z).
$$

Collecting by powers of $z$,

$$
8z+3 = (4A-2B)z + (A+B),
$$

so $4A - 2B = 8$ and $A + B = 3$. Doubling the second equation gives $2A + 2B = 6$, and adding it to the first gives $6A = 14$, hence

$$
A = \frac{7}{3} \approx 2.33, \qquad B = 3 - A = \frac{2}{3} \approx 0.67.
$$

Check: $\frac{7/3}{1-2z} + \frac{2/3}{1+4z} = \frac{\frac{7}{3}(1+4z) + \frac{2}{3}(1-2z)}{(1-2z)(1+4z)} = \frac{3+8z}{(1-2z)(1+4z)}$.

## Rubric Notes

Point weight printed in the source: 15.00, attempt scored 15.00/15.00 (Question 1, state Correct).

Official accepted values (verbatim from the review, in printed order):

- Menyamakan penyebut kedua ruas: "One possible correct answer is: 4, 2"
- Kelompokkan berdasarkan variabel $z$: "One possible correct answer is: 4, 2"
- Persamaan (i), (ii), dan nilai $A$, $B$: "One possible correct answer is: 4, 2, 2, 2, 2.33, 0.67"

The attempt entered $B = 0.66$ and was still marked correct, so the truncated value is accepted as well.

All values were re-checked with sympy (apart and solve): $A = 7/3$ and $B = 2/3$.