---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 92
question_label: "8.1 Exercise 28"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q92.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 472 / book p. 458)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to P_2$ be the mapping defined by
$$T(a_0+a_1x+a_2x^{2}) = 3a_0 + a_1x + (a_0+a_1)x^{2}.$$
a. Show that $T$ is linear.

b. Find a basis for the kernel of $T$.

c. Find a basis for the range of $T$.

## Hint

Write $T$ as multiplication by the coordinate matrix with columns $T(1)$, $T(x)$, $T(x^{2})$.

## Solution

**a.** Relative to the basis $\{1, x, x^{2}\}$ the map is multiplication by
$$[T] = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 1 & 0 \end{bmatrix},$$
so it is linear. Directly, $T(p+q) = T(p)+T(q)$ and $T(kp) = kT(p)$ because each coordinate is a linear expression in $a_0, a_1, a_2$.

**b.** $T(p) = 0$ means $3a_0 = 0$, $a_1 = 0$, and $a_0+a_1 = 0$, so $a_0 = a_1 = 0$ and $a_2$ is free. Hence $\ker(T) = \operatorname{span}\{x^{2}\}$.

**c.** $R(T) = \operatorname{span}\{T(1), T(x)\} = \operatorname{span}\{3+x^{2}, x+x^{2}\}$.
