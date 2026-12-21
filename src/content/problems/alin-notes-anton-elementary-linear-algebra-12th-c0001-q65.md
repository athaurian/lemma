---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q65.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 38)"
rubric_files: []
has_diagram: true
---

## Problem

Find the coefficients $a$, $b$, $c$, and $d$ so that the curve shown in the accompanying figure is the graph of the equation $y = ax^3 + bx^2 + cx + d$.

![Cubic curve through (0, 10), (1, 7), (3, -11) and (4, -14)](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0001-q65-fig1.svg)

## Hint

Each labeled point gives one linear equation in $a$, $b$, $c$, $d$: substitute its coordinates into $y = ax^3 + bx^2 + cx + d$.

## Solution

Substituting the four points $(0, 10)$, $(1, 7)$, $(3, -11)$, $(4, -14)$:
$$\begin{aligned} d &= 10 \\ a + b + c + d &= 7 \\ 27a + 9b + 3c + d &= -11 \\ 64a + 16b + 4c + d &= -14 \end{aligned}$$
With $d = 10$ this becomes
$$\begin{aligned} a + b + c &= -3 \\ 27a + 9b + 3c &= -21 \\ 64a + 16b + 4c &= -24 \end{aligned}$$
Dividing the last two equations by 3 and 4 gives $9a + 3b + c = -7$ and $16a + 4b + c = -6$. Subtracting the first equation from each:
$$8a + 2b = -4, \qquad 15a + 3b = -3,$$
that is $4a + b = -2$ and $5a + b = -1$. Hence $a = 1$, $b = -6$, and $c = -3 - a - b = 2$.

The curve is $y = x^3 - 6x^2 + 2x + 10$.
