---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 91
question_label: "8.1 Exercise 27"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q91.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 472 / book p. 458)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_3 \to P_2$ be the mapping defined by
$$T(a_0+a_1x+a_2x^{2}+a_3x^{3}) = 5a_0 + a_3x^{2}.$$
a. Show that $T$ is linear.

b. Find a basis for the kernel of $T$.

c. Find a basis for the range of $T$.

## Hint

$T$ is a combination of coordinate projections, and the kernel is the set of polynomials for which $5a_0 = 0$ and $a_3 = 0$.

## Solution

**a.** If $p = a_0+a_1x+a_2x^{2}+a_3x^{3}$ and $q = b_0+b_1x+b_2x^{2}+b_3x^{3}$, then
$$T(p+q) = 5(a_0+b_0) + (a_3+b_3)x^{2} = T(p)+T(q), \qquad T(kp) = 5(ka_0) + (ka_3)x^{2} = kT(p),$$
so $T$ is linear.

**b.** $T(p) = 0$ exactly when $a_0 = 0$ and $a_3 = 0$, so $\ker(T) = \operatorname{span}\{x, x^{2}\}$.

**c.** $T(p) = 5a_0 + a_3x^{2}$ ranges over all of $\operatorname{span}\{1, x^{2}\}$, so $R(T) = \operatorname{span}\{1, x^{2}\}$.
