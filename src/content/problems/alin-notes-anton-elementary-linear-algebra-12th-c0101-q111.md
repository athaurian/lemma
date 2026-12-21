---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Find an equation that represents the family of all second-degree polynomials that pass through the points $(0, 1)$ and $(1, 2)$. [Hint: The equation will involve one arbitrary parameter that produces the members of the family when varied.]

(b) By hand, or with the help of a graphing utility, sketch four curves in the family.

## Hint

Write $p(x) = ax^2 + bx + c$ and impose the two point conditions.

## Solution

(a) With $p(x) = ax^2 + bx + c$: $p(0) = 1$ gives $c = 1$, and $p(1) = 2$ gives $a + b + 1 = 2$, so $b = 1 - a$. Hence
$$p(x) = ax^2 + (1 - a)x + 1 = a(x^2 - x) + x + 1,$$
with $a$ an arbitrary parameter.

(b) Every member of the family is a parabola (or, for $a = 0$, the line $y = x + 1$) through $(0,1)$ and $(1,2)$. For $a > 0$ the parabola opens upward and the vertex lies below the chord joining the two points. For $a < 0$ it opens downward with the vertex above the chord. Larger $|a|$ makes the parabola narrower. For example, $a = 1$ gives $y = x^2 + 1$, $a = -1$ gives $y = -x^2 + 2x + 1$, $a = 2$ gives $y = 2x^2 - x + 1$, and $a = 0$ gives the line $y = x + 1$.
