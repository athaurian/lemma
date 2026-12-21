---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 114
question_label: "8.2 Exercise 10"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the linear transformation $T : P_2 \to P_2$ defined by $T(p(x)) = p(x+1)$ is one-to-one. Do you think that this transformation is onto?

## Hint

If $p(x+1) = 0$, what does that say about $p$? For onto, try to hit $q(x)$ with $p(x) = q(x-1)$.

## Solution

If $T(p) = p(x+1) = 0$ as a polynomial, then $p$ is the zero polynomial, so $\ker(T) = \{0\}$ and $T$ is one-to-one.

$T$ is also onto: given $q \in P_2$, the polynomial $p(x) = q(x-1)$ satisfies $T(p) = q(x)$. So $T$ is invertible, with inverse $p(x) \mapsto p(x-1)$.
