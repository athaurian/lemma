---
id: "dm2-preclass-quiz-02-q06"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 02 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-02"
question_number: 6
question_label: "6"
points: 30
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 02_ Attempt review.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 6 correct (30.00/30.00)."
  - "Moodle multianswer with 18 fill-ins along the Euclidean algorithm and the Bezout step. correct_choice is null because an unlabeled 18-value array would be meaningless, so the official value of every blank is tabulated in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Hitunglah GCD(5148, 255) menggunakan algoritma Euclidean dengan melengkapi bagian - bagian berikut.

**Cara pengisian:** Untuk setiap baris yang berbentuk $a = dq + c$, pastikan $d$ adalah pembagi (*divisor*) dan $q$ adalah hasil bagi (*quotient*)

$5148 = 255 \cdot$ [Blank] $+$ [Blank]

[Blank] $=$ [Blank] $\cdot$ [Blank] $+$ [Blank]

[Blank] $=$ [Blank] $\cdot$ [Blank] $+$ [Blank]

[Blank] $=$ [Blank] $\cdot$ [Blank] $+$ [Blank]

Dengan demikian, GCD(5148, 255) adalah [Blank]

Dengan menggunakan Teorema Bezout, nyatakan GCD(5148, 255) sebagai bentuk kombinasi linear.

[Blank] $=$ [Blank] $\cdot 5148 +$ [Blank] $\cdot 255$

## Hint

In each line divide the previous divisor by the previous remainder, recording the quotient and the new remainder. After the last nonzero remainder gives the GCD, back-substitute upward to obtain the Bezout coefficients.

## Solution

Euclidean algorithm:

$$5148 = 255 \cdot 20 + 48$$
$$255 = 48 \cdot 5 + 15$$
$$48 = 15 \cdot 3 + 3$$
$$15 = 3 \cdot 5 + 0$$

The last nonzero remainder is $\gcd(5148, 255) = 3$.

For Bezout, back-substitute from $3 = 48 - 3 \cdot 15$:

$$3 = 48 - 3 \cdot (255 - 5 \cdot 48) = 16 \cdot 48 - 3 \cdot 255$$

and $48 = 5148 - 20 \cdot 255$, so

$$3 = 16 \cdot (5148 - 20 \cdot 255) - 3 \cdot 255 = 16 \cdot 5148 - 323 \cdot 255.$$

Check: $16 \cdot 5148 - 323 \cdot 255 = 82368 - 82365 = 3$.

## Rubric Notes

Point weight printed in the source: 30.00, attempt scored 30.00/30.00 (Question 6, state Correct).

Official accepted values (every blank marked correct in the review, in reading order: 18 values):

- $5148 = 255 \cdot 20 + 48$
- $255 = 48 \cdot 5 + 15$
- $48 = 15 \cdot 3 + 3$
- $15 = 3 \cdot 5 + 0$
- $\gcd(5148, 255) = 3$
- $3 = 16 \cdot 5148 + (-323) \cdot 255$

The chain and the Bezout identity were re-checked with Python.
