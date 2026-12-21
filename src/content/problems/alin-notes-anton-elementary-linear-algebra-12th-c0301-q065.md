---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q065"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 65
question_label: "Chapter 4 Supplementary Exercise 18"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A vector space $V$ is said to be the direct sum of its subspaces $U$ and $W$, written $V = U \oplus W$, if every vector in $V$ can be expressed in exactly one way as $\mathbf{v} = \mathbf{u} + \mathbf{w}$, where $\mathbf{u}$ is a vector in $U$ and $\mathbf{w}$ is a vector in $W$.

a. Prove that $V = U \oplus W$ if and only if every vector in $V$ is the sum of some vector in $U$ and some vector in $W$ and $U \cap W = \{\mathbf{0}\}$.

b. Let $U$ be the $xy$-plane and $W$ the $z$-axis in $\mathbb{R}^3$. Is it true that $\mathbb{R}^3 = U \oplus W$? Explain.

c. Let $U$ be the $xy$-plane and $W$ the $yz$-plane in $\mathbb{R}^3$. Can every vector in $\mathbb{R}^3$ be expressed as the sum of a vector in $U$ and a vector in $W$? Is it true that $\mathbb{R}^3 = U \oplus W$? Explain.

## Hint

For the direct sum, existence of a decomposition is the "sum" part and uniqueness is what forces $U \cap W = \{\mathbf{0}\}$. For (c), look for a vector in both planes.

## Solution

**a.** ($\Rightarrow$) If $V = U \oplus W$, then every vector is a sum of a vector in $U$ and a vector in $W$ by definition. If $\mathbf{z} \in U \cap W$, then $\mathbf{z} = \mathbf{z} + \mathbf{0} = \mathbf{0} + \mathbf{z}$ are two representations, so uniqueness forces $\mathbf{z} = \mathbf{0}$.

($\Leftarrow$) Suppose every vector is a sum $\mathbf{u} + \mathbf{w}$ with $\mathbf{u} \in U$, $\mathbf{w} \in W$, and $U \cap W = \{\mathbf{0}\}$. If $\mathbf{u}_1 + \mathbf{w}_1 = \mathbf{u}_2 + \mathbf{w}_2$, then
$$\mathbf{u}_1 - \mathbf{u}_2 = \mathbf{w}_2 - \mathbf{w}_1 \in U \cap W = \{\mathbf{0}\},$$
so $\mathbf{u}_1 = \mathbf{u}_2$ and $\mathbf{w}_1 = \mathbf{w}_2$. The representation is unique, hence $V = U \oplus W$.

**b. Yes.** Every $(x, y, z) = (x, y, 0) + (0, 0, z)$ with $(x, y, 0) \in U$ and $(0, 0, z) \in W$, and $U \cap W = \{\mathbf{0}\}$ (the only vector that is both in the $xy$-plane and on the $z$-axis is the origin). By part (a), $\mathbb{R}^3 = U \oplus W$.

**c. Yes for the sum, no for the direct sum.** Every $(x, y, z) = (x, y, 0) + (0, 0, z)$ with $(x, y, 0) \in U$ and $(0, 0, z) \in W$, so every vector is such a sum. But $U \cap W$ is the $y$-axis, not $\{\mathbf{0}\}$: for example $(0, 1, 0)$ lies in both. The representation is not unique, since $(x, y, z) = (x, 0, 0) + (0, y, z)$ as well. Hence $\mathbb{R}^3 \neq U \oplus W$.
