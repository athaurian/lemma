---
id: "dm2-preclass-quiz-05-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 05 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-05"
question_number: 4
question_label: "4"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 05_ Attempt review.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (20.00/20.00)."
  - "Guided fill-in deriving an explicit formula from a closed-form generating function. Attempt answers were replaced by [Blank] placeholders and the accepted values are recorded in Rubric Notes."
  - "The source PDF draws formulas as vector outlines. Formulas were reconstructed from the tagged PDF's MathJax alt text and cross-checked against 300-DPI page renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Sebuah barisan direpresentasikan oleh bentuk tertutup fungsi pembangkit $G(z) = \frac{3}{(1+2z)} - \frac{6}{(1-3z)}$. Tentukan bentuk eksplisit dari barisan tersebut dengan mengikuti langkah-langkah berikut.

- Bentuk $\frac{3}{(1+2z)}$ merupakan sebuah barisan geometri yang suku ke-$n$ dari barisan ini dapat dirumuskan menjadi [Blank] $\cdot ($ [Blank] $)^n$
- Bentuk $\frac{6}{(1-3z)}$ merupakan sebuah barisan geometri yang suku ke-$n$ dari barisan ini dapat dirumuskan menjadi [Blank] $\cdot ($ [Blank] $)^n$
- Dengan demikian barisan yang direpresentasikan oleh $G(z) = \frac{3}{(1+2z)} - \frac{6}{(1-3z)}$ juga dapat direpresentasikan dalam bentuk eksplisit $a_n =$ [Blank] $\cdot ($ [Blank] $)^n -$ [Blank] $\cdot ($ [Blank] $)^n$

## Hint

Each piece $\frac{c}{1-rz}$ is a geometric series whose $n$-th coefficient is $c\,r^n$. Read off $c$ and $r$ from both denominators, then combine the two terms.

## Solution

$\frac{3}{1+2z} = 3\sum_{n\ge0}(-2)^n z^n$, so its $n$-th term is $3 \cdot (-2)^n$.

$\frac{6}{1-3z} = 6\sum_{n\ge0}3^n z^n$, so its $n$-th term is $6 \cdot 3^n$.

By linearity of the coefficient map,

$$a_n = 3 \cdot (-2)^n - 6 \cdot 3^n.$$

Check: expanding $G(z)$ gives $-3, -24, -42, -186, \ldots$, and the formula gives the same values for $n = 0, 1, 2, 3$.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 4, state Correct).

Official accepted values (the review prints "One possible correct answer is" for each row):

| Row | Accepted values |
| --- | --- |
| Geometric form of $\frac{3}{(1+2z)}$: coefficient, ratio | 3, -2 |
| Geometric form of $\frac{6}{(1-3z)}$: coefficient, ratio | 6, 3 |
| Explicit form: printed answer line | 3, 6, -2, 3 |

The explicit-form answer line is printed in a different order from the blanks on the page. Visually the accepted formula is $a_n = 3 \cdot (-2)^n - 6 \cdot 3^n$.

All values were re-checked with sympy series expansion.