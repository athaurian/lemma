---
id: "dm2-preclass-quiz-05-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 05 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-05"
question_number: 1
question_label: "1"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 05_ Attempt review.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (20.00/20.00)."
  - "Guided fill-in derivation. Attempt answers were replaced by [Blank] placeholders and the accepted values are recorded in Rubric Notes."
  - "The source PDF draws formulas as vector outlines. Formulas were reconstructed from the tagged PDF's MathJax alt text and cross-checked against 300-DPI page renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diketahui suatu barisan bilangan sebagai berikut: $2, 4, 8, 16, 32, 64, \ldots$

Bentuk pangkat dari fungsi pembangkit barisan tersebut adalah

$G(z) =$ [Blank] $+$ [Blank]$z +$ [Blank]$z^2 +$ [Blank]$z^3 +$ [Blank]$z^4 + \ldots$ (i)

Jika persamaan (i) dikalikan dengan $2z$, maka bentuk pangkat fungsi pembangkit tersebut menjadi

$2z \cdot G(z) =$ [Blank]$z +$ [Blank]$z^2 +$ [Blank]$z^3 +$ [Blank]$z^4 + \ldots$ (ii)

Jika dilakukan operasi sebagai berikut: persamaan (i) $-$ persamaan (ii), maka hasilnya adalah

$($ [Blank] $) \cdot G(z) =$ [Blank] (iii)

Berdasarkan persamaan (iii), bentuk tertutup fungsi pembangkit dari barisan tersebut adalah

$G(z) =$ [Blank] $/$ ( [Blank] ).

## Hint

Recognize $G(z) = 2 + 4z + 8z^2 + \ldots$ as a geometric series, then subtract $2z\,G(z)$ from $G(z)$ so every term after the first cancels.

## Solution

The sequence is $2, 4, 8, 16, 32, \ldots$, so

$$G(z) = 2 + 4z + 8z^2 + 16z^3 + 32z^4 + \ldots = \sum_{n\ge0} 2^{n+1} z^n.$$

Multiplying by $2z$ shifts every power up by one:

$$2z\,G(z) = 4z + 8z^2 + 16z^3 + 32z^4 + \ldots$$

Subtracting the second equation from the first cancels all terms from $z$ onward:

$$G(z) - 2z\,G(z) = (1-2z)\,G(z) = 2.$$

Therefore

$$G(z) = \frac{2}{1-2z}.$$

Check: $\frac{2}{1-2z} = 2(1 + 2z + 4z^2 + 8z^3 + \ldots) = 2 + 4z + 8z^2 + 16z^3 + \ldots$, and the coefficient of $z^n$ is $2^{n+1}$, as required.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 1, state Correct).

Accepted values (every blank in the review is marked correct):

| Blank | Accepted value |
| --- | --- |
| First display, coefficients of $z^0$ to $z^4$ | 2, 4, 8, 16, 32 |
| Second display, coefficients of $z^1$ to $z^4$ | 4, 8, 16, 32 |
| Factor multiplying $G(z)$ in (iii) | 1-2z |
| Right-hand side of (iii) | 2 |
| Numerator of $G(z)$ | 2 |
| Denominator of $G(z)$ | 1-2z |

All values were re-checked with sympy (`series`).