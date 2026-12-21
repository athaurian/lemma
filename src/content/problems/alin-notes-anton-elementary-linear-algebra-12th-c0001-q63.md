---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q63.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 38)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the following system of nonlinear equations for $x$, $y$, and $z$.

$$\begin{aligned} x^2 + y^2 + z^2 &= 6 \\ x^2 - y^2 + 2z^2 &= 2 \\ 2x^2 + y^2 - z^2 &= 3 \end{aligned}$$

[Hint: Begin by making the substitutions $X = x^2$, $Y = y^2$, $Z = z^2$.]

## Hint

With $X = x^2$, $Y = y^2$, $Z = z^2$ the system is linear. Solve it, then take square roots with both signs.

## Solution

With $X = x^2$, $Y = y^2$, $Z = z^2$ the system is linear:
$$\begin{aligned} X + Y + Z &= 6 \\ X - Y + 2Z &= 2 \\ 2X + Y - Z &= 3 \end{aligned}$$
Adding the first two equations gives $2X + 3Z = 8$, and subtracting the first from the third gives $X - 2Z = -3$, so $X = 2Z - 3$. Then $2(2Z - 3) + 3Z = 8$, so $7Z = 14$, $Z = 2$, $X = 1$, and $Y = 6 - 1 - 2 = 3$.

Thus $x^2 = 1$, $y^2 = 3$, $z^2 = 2$, giving $x = \pm 1$, $y = \pm\sqrt{3}$, $z = \pm\sqrt{2}$. The signs are independent, so there are $2 \cdot 2 \cdot 2 = 8$ solutions.
