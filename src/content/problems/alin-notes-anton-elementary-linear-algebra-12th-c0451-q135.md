---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 135
question_label: "8.2 Exercise 31"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q135.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_1 : P_2 \to P_3$ and $T_2 : P_3 \to P_3$ be the linear transformations given by the formulas
$$T_1(p(x)) = xp(x) \quad \text{and} \quad T_2(p(x)) = p(x+1).$$
a. Find formulas for
$$T_1^{-1}(p(x)), \quad T_2^{-1}(p(x)) \quad \text{and} \quad (T_1^{-1} \circ T_2^{-1})(p(x)).$$
b. Verify that $(T_2 \circ T_1)^{-1} = T_1^{-1} \circ T_2^{-1}$.

## Hint

$T_1^{-1}$ is defined on the range of $T_1$, the polynomials with zero constant term, where it divides by $x$. $T_2^{-1}$ shifts back by one.

## Solution

**a.** On $R(T_1)$ (polynomials with zero constant term), $T_1^{-1}(p(x)) = p(x)/x$. And $T_2^{-1}(p(x)) = p(x-1)$. Hence
$$(T_1^{-1} \circ T_2^{-1})(p(x)) = \frac{p(x-1)}{x}.$$

**b.** $(T_2 \circ T_1)(p(x)) = T_2(xp(x)) = (x+1)p(x+1)$. Applying $T_1^{-1} \circ T_2^{-1}$ to $q(x) = (x+1)p(x+1)$ gives
$$\frac{q(x-1)}{x} = \frac{x\,p(x)}{x} = p(x),$$
so indeed $(T_2 \circ T_1)^{-1} = T_1^{-1} \circ T_2^{-1}$ on the range of $T_2 \circ T_1$.
