---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ be an $n \times n$ matrix, $B$ a nonzero $n \times 1$ matrix, and $x$ a vector in $R^n$ expressed in matrix notation. Is $T(x) = Ax + B$ a linear operator on $R^n$? Justify your answer.

## Hint

Test the definition with $x = 0$ and with scalar multiples of $x$.

## Solution

No, not unless $B = 0$. A linear operator must satisfy $T(0) = 0$, but $T(0) = A0 + B = B \neq 0$. Also $T(kx) = kAx + B$, while $kT(x) = kAx + kB$, and these differ when $B \neq 0$ and $k \neq 1$. The map is an affine transformation (a translation composed with a linear operator), not a linear one.

When $B = 0$, $T(x) = Ax$ is linear, since $A(x + y) = Ax + Ay$ and $A(kx) = kAx$.
