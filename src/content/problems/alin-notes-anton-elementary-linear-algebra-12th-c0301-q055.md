---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q055"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 55
question_label: "Chapter 4 Supplementary Exercise 8"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Must a basis for $P_n$ contain a polynomial of degree $k$ for each $k = 0, 1, 2, \ldots, n$? Justify your answer.

## Hint

A basis needs $n + 1$ linearly independent polynomials, but nothing forces their degrees to cover every value. Try $n = 1$ first.

## Solution

No, not for $n \ge 1$.

In $P_1$, the set $\{x,\ 1 + x\}$ is a basis: both vectors are in $P_1$, they are linearly independent, and there are $2 = \dim P_1$ of them. But it contains no polynomial of degree $0$.

For general $n \ge 1$, the set
$$\{x,\ 1 + x,\ x^2,\ x^3, \ldots, x^n\}$$
has $n + 1$ polynomials and is linearly independent: the polynomial $x$ has degree $1$, and the remaining elements are $1 + x, x^2, \ldots, x^n$, whose degrees $1, 2, \ldots, n$ are all distinct and nonzero. Since $\dim P_n = n + 1$, it is a basis, yet no element has degree $0$.
