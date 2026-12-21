---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 125
question_label: "8.2 Exercise 21"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q125.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : \mathbb{R}^{n} \to \mathbb{R}^{n}$ be the linear operator defined by the formula
$$T(x_1, x_2, \ldots, x_n) = (a_1x_1, a_2x_2, \ldots, a_nx_n)$$
where $a_1, \ldots, a_n$ are constants.

a. Under what conditions will $T$ have an inverse?

b. Assuming that the conditions determined in part (a) are satisfied, find a formula for $T^{-1}(x_1, x_2, \ldots, x_n)$.

## Hint

$T$ is diagonal, so it is invertible exactly when no diagonal entry is zero.

## Solution

**a.** $T$ has an inverse exactly when $a_i \neq 0$ for every $i$. If some $a_i = 0$, then the $i$-th standard basis vector is a nonzero vector in the kernel. If all $a_i \neq 0$, the kernel is $\{0\}$ and $T$ is invertible.

**b.**
$$T^{-1}(x_1, x_2, \ldots, x_n) = \left(\frac{x_1}{a_1}, \frac{x_2}{a_2}, \ldots, \frac{x_n}{a_n}\right).$$
