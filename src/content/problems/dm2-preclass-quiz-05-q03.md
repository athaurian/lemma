---
id: "dm2-preclass-quiz-05-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 05 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-05"
question_number: 3
question_label: "3"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 05_ Attempt review.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 correct (20.00/20.00)."
  - "Three generating functions with five blanks each. Attempt answers were replaced by [Blank] placeholders and the accepted sequences are recorded in Rubric Notes."
  - "The source PDF draws formulas as vector outlines. Formulas were reconstructed from the tagged PDF's MathJax alt text and cross-checked against 300-DPI page renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Untuk setiap fungsi pembangkit dalam bentuk tertutup berikut, tentukan barisan yang dibentuk olehnya. Tuliskan suku ke-0 hingga suku ke-4 dari masing-masing barisan!

a. $G(z) = 4 + 4z + 4z^2 + 4z^3 + \frac{z}{1-4z^2}$ merepresentasikan barisan: [Blank], [Blank], [Blank], [Blank], [Blank]

b. $G(z) = \frac{2z}{1-5z^2}$ merepresentasikan barisan: [Blank], [Blank], [Blank], [Blank], [Blank]

c. $G(z) = \frac{7(z-4)}{1+6z^2}$ merepresentasikan barisan: [Blank], [Blank], [Blank], [Blank], [Blank]

## Hint

Expand each rational function as a power series around $z = 0$. The coefficient of $z^k$ is the $k$-th term of the sequence.

## Solution

a. $\frac{z}{1-4z^2} = z + 4z^3 + 16z^5 + \ldots$ has only odd powers, which means $G(z) = 4 + 5z + 4z^2 + 8z^3 + 0z^4 + \ldots$ and the first five terms are $4, 5, 4, 8, 0$.

b. $\frac{2z}{1-5z^2} = 2z + 10z^3 + 50z^5 + \ldots$ yields the first five terms $0, 2, 0, 10, 0$.

c. $\frac{7(z-4)}{1+6z^2} = 7(z-4)(1 - 6z^2 + 36z^4 - \ldots) = -28 + 7z + 168z^2 - 42z^3 - 1008z^4 + \ldots$ yields the first five terms $-28, 7, 168, -42, -1008$.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 3, state Correct).

Official accepted values (the review prints "One possible correct answer is" for each part):

| Part | Accepted sequence |
| --- | --- |
| a | 4, 5, 4, 8, 0 |
| b | 0, 2, 0, 10, 0 |
| c | -28, 7, 168, -42, -1008 |

All three sequences were re-checked with sympy series expansion.