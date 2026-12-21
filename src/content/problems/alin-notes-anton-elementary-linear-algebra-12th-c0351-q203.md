---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q203"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 203
question_label: "6.3 Exercise 53"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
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

Prove that the diagonal entries of $R$ in Formula (16) are nonzero.

## Hint

The $j$-th diagonal entry is $\langle u_j, q_j\rangle$. Show that $u_j$ is not in the span of $q_1, \ldots, q_{j-1}$.

## Solution

In the QR-decomposition $R_{jj} = \langle u_j, q_j\rangle$, where $q_1, \ldots, q_n$ are the orthonormal vectors obtained from the column vectors $u_1, \ldots, u_n$ of $A$.

We have $\operatorname{span}\{q_1, \ldots, q_j\} = \operatorname{span}\{u_1, \ldots, u_j\}$. Since the columns of $A$ are linearly independent, $u_j \notin \operatorname{span}\{u_1, \ldots, u_{j-1}\} = \operatorname{span}\{q_1, \ldots, q_{j-1}\}$. But $u_j$ does lie in $\operatorname{span}\{q_1, \ldots, q_j\}$, so its coefficient of $q_j$ in that expansion is nonzero. That coefficient is exactly $\langle u_j, q_j\rangle = R_{jj}$, since the $q_i$ are orthonormal. Hence $R_{jj} \neq 0$, so $R$ is invertible.
