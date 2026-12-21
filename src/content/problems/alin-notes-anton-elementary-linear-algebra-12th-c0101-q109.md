---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q109.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: false
---

## Problem

Find the cubic polynomial whose graph passes through the points $(-1, -1)$, $(0, 1)$, $(1, 3)$, $(4, -1)$.

## Hint

Write $p(x) = ax^3 + bx^2 + cx + d$ and impose the four point conditions.

## Solution

With $p(x) = ax^3 + bx^2 + cx + d$ and $p(0) = 1$, we have $d = 1$. The remaining conditions are
$$\begin{aligned} -a + b - c + 1 &= -1 \\ a + b + c + 1 &= 3 \\ 64a + 16b + 4c + 1 &= -1 \end{aligned}$$
Adding the first two equations gives $2b + 2 = 2$, so $b = 0$. Then $a + c = 2$ and $64a + 4c = -2$, that is $16a + c = -\frac{1}{2}$. Subtracting gives $15a = -\frac{5}{2}$, so $a = -\frac{1}{6}$ and $c = \frac{13}{6}$. Therefore
$$p(x) = -\frac{1}{6}x^3 + \frac{13}{6}x + 1.$$
