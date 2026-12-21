---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 138
question_label: "6.2 Exercise 43"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\{w_1, w_2, \ldots, w_k\}$ be a basis for a subspace $W$ of $V$. Prove that $W^\perp$ consists of all vectors in $V$ that are orthogonal to every basis vector.

## Hint

Prove the two inclusions using the definition of $W^\perp$ and the spanning property of a basis.

## Solution

Let $S = \{v \in V : \langle v,w_i\rangle = 0 \text{ for all } i\}$.

If $v\in W^\perp$, then $v$ is orthogonal to every vector of $W$, in particular to each $w_i$, so $W^\perp \subseteq S$.

Conversely, if $v\in S$ and $w\in W$, write $w = c_1w_1+\cdots+c_kw_k$. Then

$$\langle v,w\rangle = \sum_i c_i\langle v,w_i\rangle = 0,$$

so $v\in W^\perp$. Hence $S\subseteq W^\perp$ and the two sets are equal.
