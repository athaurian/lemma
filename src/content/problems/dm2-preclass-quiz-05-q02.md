---
id: "dm2-preclass-quiz-05-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 05 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-05"
question_number: 2
question_label: "2"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "true-false"
correct_choice:
  - "SALAH"
  - "BENAR"
  - "SALAH"
  - "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 05_ Attempt review.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 correct (20.00/20.00)."
  - "Four true-false statements in one Moodle question. Attempt answers were replaced by [Blank] placeholders and are recorded in Rubric Notes and correct_choice."
  - "The source PDF draws formulas as vector outlines. Formulas were reconstructed from the tagged PDF's MathJax alt text and cross-checked against 300-DPI page renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Tentukan apakah pernyataan berikut benar atau salah.

1. Bentuk tertutup dari barisan $0, 2, 2, 2, 2, 2, \ldots$ adalah $\frac{2}{1-x}$ ( [Blank] ).
2. Bentuk tertutup dari barisan $3, -3, 3, -3, 3, -3, \ldots$ adalah $\frac{3}{1+x}$ ( [Blank] ).
3. $\frac{-2x^2}{1-x}$ merupakan bentuk tertutup dari barisan $-2, -2, -1, -1, -1, -1, -1, -1\ldots$ ( [Blank] ).
4. $a_n = 2n + 3$ untuk $n \ge 0$ dan $\frac{2x}{(1-x)^2}$ merepresentasikan barisan yang sama ( [Blank] ).

## Hint

Expand each proposed closed form as a power series and compare its coefficients with the sequence it claims to represent.

## Solution

1. $\frac{2}{1-x} = 2 + 2x + 2x^2 + \ldots$ gives $2, 2, 2, \ldots$, which starts at 2 instead of 0. The closed form of $0, 2, 2, \ldots$ is $\frac{2x}{1-x}$, so the statement is SALAH.
2. $\frac{3}{1+x} = 3 - 3x + 3x^2 - \ldots$ gives exactly $3, -3, 3, \ldots$. BENAR.
3. $\frac{-2x^2}{1-x} = -2x^2 - 2x^3 - \ldots$ gives $0, 0, -2, -2, \ldots$, not $-2, -2, -1, \ldots$. SALAH.
4. $a_n = 2n+3$ produces $3, 5, 7, \ldots$, while $\frac{2x}{(1-x)^2} = \sum_{n\ge0} 2n\,x^n$ produces $0, 2, 4, \ldots$. SALAH.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 2, state Correct).

Answers marked correct in the review, in statement order: SALAH, BENAR, SALAH, SALAH.

All four statements were re-checked with sympy (`series`).