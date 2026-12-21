---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let $v_1, v_2, \ldots, v_m$ be fixed vectors in $R^n$, and let $T : R^n \to R^m$ be the function defined by $T(x) = (x \cdot v_1, x \cdot v_2, \ldots, x \cdot v_m)$, where $x \cdot v_i$ is the Euclidean inner product on $R^n$.

(a) Show that $T$ is a linear transformation.

(b) Show that the matrix with row vectors $v_1, v_2, \ldots, v_m$ is the standard matrix for $T$.

## Hint

Use the bilinearity of the dot product for (a). For (b), note that the $i$-th component of $T(x)$ is $v_i^T x$.

## Solution

(a) For vectors $x, y$ and scalars $k$:

$$T(x + y) = ((x + y) \cdot v_1, \ldots, (x + y) \cdot v_m) = (x \cdot v_1 + y \cdot v_1, \ldots, x \cdot v_m + y \cdot v_m) = T(x) + T(y),$$

and $T(kx) = ((kx) \cdot v_1, \ldots, (kx) \cdot v_m) = k(x \cdot v_1, \ldots, x \cdot v_m) = kT(x)$. Hence $T$ is linear.

(b) The $i$-th component of $T(x)$ is $x \cdot v_i = v_i^T x$, which is the $i$-th row of the product $Mx$ when the rows of $M$ are $v_1^T, \ldots, v_m^T$. Hence the matrix whose row vectors are $v_1, \ldots, v_m$ is the standard matrix for $T$.
