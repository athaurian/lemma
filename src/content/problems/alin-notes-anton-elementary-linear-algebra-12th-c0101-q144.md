---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q144.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 130)"
rubric_files: []
has_diagram: false
---

## Problem

Find positive integers that satisfy
$$x + y + z = 9, \qquad x + 5y + 10z = 44.$$

## Hint

Eliminate $x$ to get one equation in $y$ and $z$, then test the positive integers that fit.

## Solution

Subtracting the first equation from the second gives
$$4y + 9z = 35.$$
Since $4y = 35 - 9z$ must be positive, $9z < 35$, so $z \le 3$. Reducing $4y = 35 - 9z$ modulo $4$ gives $z \equiv 3 \pmod 4$ (because $35 \equiv 3$ and $9 \equiv 1$), so the only possible value is $z = 3$. Then $4y = 8$, hence $y = 2$, and $x = 9 - 2 - 3 = 4$.

The positive integer solution is $x = 4$, $y = 2$, $z = 3$.
