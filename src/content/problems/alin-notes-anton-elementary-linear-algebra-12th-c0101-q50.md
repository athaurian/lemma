---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 50
question_label: "50"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 104)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Prove: If $T : R^n \to R^m$ is a matrix transformation, then $T(\mathbf{0}) = \mathbf{0}$; that is, $T$ maps the zero vector in $R^n$ into the zero vector in $R^m$.

(b) The converse of this is not true. Find an example of a mapping $T : R^n \to R^m$ for which $T(\mathbf{0}) = \mathbf{0}$ but which is not a matrix transformation.

## Hint

For (a), write $T = T_A$ and use $A\mathbf{0} = \mathbf{0}$. For (b), use a nonlinear map that fixes the origin.

## Solution

(a) If $T$ is a matrix transformation, then $T = T_A$ for some $m \times n$ matrix $A$. Hence
$$T(\mathbf{0}) = A\mathbf{0} = \mathbf{0},$$
since every entry of $A\mathbf{0}$ is a linear combination of zeros.

(b) Let $T : R \to R$ be defined by $T(x) = x^2$. Then $T(0) = 0$, but $T$ is not a matrix transformation: $T(2) = 4$ while $2T(1) = 2$, so $T$ is not homogeneous. (Any nonlinear map fixing the origin, such as $T(x,y) = (xy, 0)$, works as well.)
