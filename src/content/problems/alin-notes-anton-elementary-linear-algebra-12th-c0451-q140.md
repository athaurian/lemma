---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 140
question_label: "8.2 Exercise 36"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q140.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $V$ be the vector space $C^{1}[0,1]$ and let $T : V \to \mathbb{R}$ be defined by
$$T(f) = f(0) + 2f'(0) + 3f'(1).$$
Verify that $T$ is a linear transformation. Determine whether $T$ is one-to-one, and justify your conclusion.

## Hint

For linearity use $(f+g)' = f'+g'$. For one-to-one look for a nonzero polynomial of degree $2$ satisfying $a + 5b + 6c = 0$ when $f = a+bx+cx^{2}$.

## Solution

**Linearity.**
$$T(f+g) = (f+g)(0) + 2(f+g)'(0) + 3(f+g)'(1) = T(f)+T(g),$$
$$T(kf) = kf(0) + 2kf'(0) + 3kf'(1) = kT(f).$$

**Not one-to-one.** For $f(x) = x^{2}-6$ we have $f(0) = -6$, $f'(0) = 0$, and $f'(1) = 2$, so
$$T(f) = -6 + 0 + 6 = 0$$
with $f \neq 0$. Hence the kernel is nontrivial and $T$ is not one-to-one.
