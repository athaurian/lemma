---
id: "dm2-preclass-quiz-05-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 05 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-05"
question_number: 5
question_label: "5"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "true-false"
correct_choice:
  - "SALAH"
  - "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 05_ Attempt review.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (20.00/20.00)."
  - "Two true-false statements. Attempt answers were replaced by [Blank] placeholders and are recorded in Rubric Notes and correct_choice."
  - "The source PDF draws formulas as vector outlines. Formulas were reconstructed from the tagged PDF's MathJax alt text and cross-checked against 300-DPI page renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Tentukan nilai kebenaran dari pernyataan-pernyataan berikut:

- deret pangkat $2 + 8x + 24x^2 + 64x^3 + \ldots$ dapat direpresentasikan ke dalam bentuk tertutup $2/(1-2z)$ ( [Blank] )
- hasil konvolusi barisan dalam bentuk tertutup $1/(2x-1)$ dan $2/(1+x)$ adalah $-2, 0, -14, -10, \ldots$ ( [Blank] )

## Hint

Expand $\frac{2}{(1-2x)^2}$ and compare it with $\frac{2}{1-2z}$. For the second statement, multiply the two generating functions and read off the coefficients of the product.

## Solution

1. $\frac{1}{(1-2x)^2} = \sum_{n\ge0}(n+1)2^n x^n = 1 + 4x + 12x^2 + 32x^3 + \ldots$, so $2 + 8x + 24x^2 + 64x^3 + \ldots = \frac{2}{(1-2x)^2}$, while $\frac{2}{1-2z} = 2 + 4z + 8z^2 + \ldots$ generates $2, 4, 8, \ldots$. SALAH.

2. $\frac{1}{2x-1} = -(1 + 2x + 4x^2 + \ldots)$ and $\frac{2}{1+x} = 2(1 - x + x^2 - \ldots)$, so the coefficients of their product are the convolution $-2, -2, -6, -10, -22, \ldots$, not $-2, 0, -14, -10, \ldots$. SALAH.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 5, state Correct).

Answers marked correct in the review, in statement order: SALAH, SALAH.

Both statements were re-checked with sympy (`series`).