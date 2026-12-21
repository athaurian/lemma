---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 43
question_label: "6 Supplementary Exercise 15"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 412 / book p. 398)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

15. Prove Theorem 6.2.5.

## Hint

Theorem 6.2.5 states that $(W^\perp)^\perp = W$ for a subspace $W$ of a finite-dimensional real inner product space. Prove one inclusion directly, then compare dimensions using $\dim V = \dim W + \dim W^\perp$.

## Solution

Theorem 6.2.5: if $W$ is a subspace of a finite-dimensional real inner product space $V$, then $(W^\perp)^\perp = W$.

First, $W \subseteq (W^\perp)^\perp$: if $\mathbf{w} \in W$, then $\langle\mathbf{w}, \mathbf{z}\rangle = 0$ for every $\mathbf{z} \in W^\perp$, which is exactly the condition $\mathbf{w} \in (W^\perp)^\perp$.

Next, every $\mathbf{v} \in V$ splits as $\mathbf{v} = \operatorname{proj}_W\mathbf{v} + (\mathbf{v} - \operatorname{proj}_W\mathbf{v})$, where the first term is in $W$ and the second is in $W^\perp$. Hence $V = W + W^\perp$. Also $W \cap W^\perp = \{\mathbf{0}\}$, since $\mathbf{w} \in W \cap W^\perp$ gives $\|\mathbf{w}\|^2 = \langle\mathbf{w}, \mathbf{w}\rangle = 0$. Therefore
$$\dim V = \dim W + \dim W^\perp.$$
Applying the same identity with $W$ replaced by $W^\perp$,
$$\dim V = \dim W^\perp + \dim (W^\perp)^\perp,$$
so $\dim (W^\perp)^\perp = \dim W$. Since $W \subseteq (W^\perp)^\perp$ and the dimensions agree, $W = (W^\perp)^\perp$.
