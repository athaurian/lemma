---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q58.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29–30, solve the following systems, where $a$, $b$, and $c$ are constants.

$$\begin{aligned} x_1 + x_2 + x_3 &= a \\ 2x_1 + 2x_3 &= b \\ 3x_2 + 3x_3 &= c \end{aligned}$$

## Hint

The coefficient matrix is invertible. Use the second equation for $x_1$ and the third for $x_2$ in terms of $x_3$, then substitute into the first.

## Solution

The second equation gives $x_1 = \frac{b}{2} - x_3$ and the third gives $x_2 = \frac{c}{3} - x_3$. Substituting into the first:
$$\left(\frac{b}{2} - x_3\right) + \left(\frac{c}{3} - x_3\right) + x_3 = a \implies x_3 = \frac{b}{2} + \frac{c}{3} - a.$$
Then
$$x_1 = \frac{b}{2} - x_3 = a - \frac{c}{3}, \qquad x_2 = \frac{c}{3} - x_3 = a - \frac{b}{2}.$$
