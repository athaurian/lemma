---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 81
question_label: "8.1 Exercise 17"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q81.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to \mathbb{R}^{3}$ be the evaluation transformation at the sequence of points $-1, 0, 1$. Find

a. $T(x^{2})$

b. $\ker(T)$

c. $R(T)$

## Hint

$T(p) = (p(-1), p(0), p(1))$. A nonzero polynomial of degree at most $2$ cannot vanish at three distinct points.

## Solution

**a.** $T(x^{2}) = ((-1)^{2}, 0^{2}, 1^{2}) = (1, 0, 1)$.

**b.** If $p(-1) = p(0) = p(1) = 0$, then $p$ has three distinct roots, but $\deg p \le 2$, so $p = 0$. Hence $\ker(T) = \{0\}$.

**c.** $\dim(P_2) = 3 = \dim(\mathbb{R}^{3})$ and $T$ is one-to-one, so $T$ is onto and $R(T) = \mathbb{R}^{3}$.
