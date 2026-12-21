---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q152.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 130)"
rubric_files: []
has_diagram: false
---

## Problem

Find values of $a$, $b$, and $c$ such that the graph of the polynomial $p(x) = ax^2 + bx + c$ passes through the points $(1, 2)$, $(-1, 6)$, and $(2, 3)$.

## Hint

Each point gives one linear equation in $a$, $b$ and $c$. Subtract the equations for $(1, 2)$ and $(-1, 6)$ to isolate $b$.

## Solution

Substituting the three points into $p(x) = ax^2 + bx + c$ gives
$$\begin{aligned} a + b + c &= 2 \\ a - b + c &= 6 \\ 4a + 2b + c &= 3 \end{aligned}$$

Subtracting the second equation from the first gives $2b = -4$, so $b = -2$. Then $a + c = 4$ from the first equation, and the third equation becomes $4a + c = 3 + 4 = 7$. Subtracting $a + c = 4$ gives $3a = 3$, so $a = 1$ and $c = 3$.

The polynomial is $p(x) = x^2 - 2x + 3$.
