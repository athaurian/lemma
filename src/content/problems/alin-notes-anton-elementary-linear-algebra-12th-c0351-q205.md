---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q205"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 205
question_label: "6.3 Exercise 55"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Prove that if $W$ is a subspace of a finite-dimensional vector space $V$, then the mapping $T : V \to W$ that is defined by $T(v) = \operatorname{proj}_W v$ is a linear transformation.

b. What are the range and kernel of the transformation in part (a)?

## Hint

The orthogonal projection is $\operatorname{proj}_W v = v - \operatorname{proj}_{W^\perp} v$ with $V = W \oplus W^\perp$. For (b) ask which vectors project to themselves and which project to zero.

## Solution

a. Every $v$ splits uniquely as $v = w_1+w_2$ with $w_1 \in W$ and $w_2 \in W^\perp$, and $T(v) = w_1$. For $v = w_1+w_2$ and $v' = w_1'+w_2'$,

$$T(v+v') = w_1+w_1' = T(v)+T(v'), \quad T(kv) = kw_1 = kT(v),$$

so $T$ is linear.

b. The range is $W$, since $T(w) = w$ for $w \in W$ and $T(v) \in W$ always. The kernel is $W^\perp$, since $T(v) = 0$ exactly when the $W$-component of $v$ vanishes, that is, $v \in W^\perp$.
