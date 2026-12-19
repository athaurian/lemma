---
id: "dm2-preclass-quiz-03-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 03 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-03"
question_number: 2
question_label: "2"
points: 10
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "61"
  - "-10"
  - "61"
  - "-10"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 03_ Attempt review.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 correct (10.00/10.00)."
  - "Two inverse blanks followed by a linear-combination row that repeats the same two values. Attempt answers were replaced by [Blank] placeholders and the accepted values are recorded in Rubric Notes."
  - "The source PDF draws every formula as vector outlines with no text layer. Formulas were transcribed from 250-DPI page renders, and math OCR was unavailable (no NVIDIA_API_KEY)."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Invers modulo dari $11 \bmod 67$ adalah [Blank] (isi dengan bilangan positif terkecil yang memungkinkan)

Invers modulo dari $67 \bmod 11$ adalah [Blank] (isi dengan bilangan negatif terbesar yang memungkinkan)

Oleh karena itu, kombinasi linier dari 11 dan 67 dapat dituliskan sebagai ([Blank] $\cdot$ 11) + ([Blank] $\cdot$ 67) = 1 (petunjuk: isian kedua kotak pada baris ini berdasarkan isian dari dua kotak sebelumnya)

## Hint

Compute each inverse with the extended Euclidean algorithm. For the second blank, enter the representative of the inverse class that is the largest negative integer.

## Solution

$11 \cdot 61 = 671 = 10 \cdot 67 + 1$, so $11^{-1} \equiv 61 \pmod{67}$ and 61 is the smallest positive representative.

$67 \equiv 1 \pmod{11}$, so $67^{-1} \equiv 1^{-1} \equiv 1 \pmod{11}$. The representatives of this class are $1 - 11k$, and the largest negative one is $1 - 11 = -10$.

The linear combination row is the Bezout identity $61 \cdot 11 + (-10) \cdot 67 = 671 - 670 = 1$.

The extended Euclidean algorithm reaches the same inverses: $67 = 6 \cdot 11 + 1$, which means $1 = 67 - 6 \cdot 11$, and $-6 \equiv 61 \pmod{67}$ while $1 \equiv -10 \pmod{11}$.

## Rubric Notes

Point weight printed in the source: 10.00, attempt scored 10.00/10.00 (Question 2, state Correct).

Official accepted values (the review prints "One possible correct answer is: 61, -10" for each of the two answer rows):

- Invers modulo dari 11 mod 67: 61
- Invers modulo dari 67 mod 11: -10
- Kombinasi linier ([Blank] $\cdot$ 11) + ([Blank] $\cdot$ 67) = 1: 61 and -10

Both inverses and the identity were re-checked with sympy (`mod_inverse` and direct multiplication).
