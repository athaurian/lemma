---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 113
question_label: "8.2 Exercise 9"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q113.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the linear transformation $T : P_2 \to \mathbb{R}^{2}$ defined by $T(p(x)) = (p(-1), p(1))$ is not one-to-one by finding a nonzero polynomial that maps into $\mathbf{0} = (0,0)$. Do you think that this transformation is onto?

## Hint

Look for a degree-$2$ polynomial vanishing at both $-1$ and $1$.

## Solution

Take $p(x) = x^{2}-1 \neq 0$. Then $p(-1) = p(1) = 0$, so $T(p) = (0,0)$ and $T$ is not one-to-one.

$T$ is onto: $T(1) = (1,1)$ and $T(x) = (-1,1)$ are independent, so the range is all of $\mathbb{R}^{2}$.
