---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 15
question_label: "9.4 Exercise 15"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
references:
  - kind: theorem
    label: "Theorem 9.4.1"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 547
    excerpt: "If $A$ is an $m \\times n$ matrix, then: (a) $A$ and $A^T A$ have the same null space. (b) $A$ and $A^T A$ have the same row space. (c) $A^T$ and $A^T A$ have the same column space. (d) $A$ and $A^T A$ have the same rank."
has_diagram: false
has_illegible: false
---

## Problem

**a.** Prove part ($b$) of Theorem 9.4.1 by first showing that $\operatorname{row}(A^T A)$ is a subspace of $\operatorname{row}(A)$.

**b.** Prove part ($c$) of Theorem 9.4.1 by using part ($b$).

## Hint

Every row of $A^T A$ has the form $\mathbf{a}_i^T A = \sum_k a_{ik}\mathbf{a}_k^T$, a linear combination of the rows of $A$. Part ($b$) says $A$ and $A^T A$ have the same row space. For part ($c$), relate column spaces to row spaces by transposing.

## Solution

**a.** Let $A$ have rows $\mathbf{a}_1^T, \ldots, \mathbf{a}_m^T$. The $i$-th row of $A^T A$ is
$$
\mathbf{a}_i^T A = \sum_k a_{ik}\mathbf{a}_k^T,
$$
which is a linear combination of the rows of $A$. Hence every row of $A^T A$ lies in $\operatorname{row}(A)$, and since $\operatorname{row}(A)$ is a subspace, $\operatorname{row}(A^T A) \subseteq \operatorname{row}(A)$.

By part ($d$) of Theorem 9.4.1, $\dim \operatorname{row}(A^T A) = \operatorname{rank}(A^T A) = \operatorname{rank}(A) = \dim \operatorname{row}(A)$. A subspace with the same dimension as the containing space equals it, hence $\operatorname{row}(A^T A) = \operatorname{row}(A)$. This is part ($b$).

**b.** The column space of a matrix equals the row space of its transpose: $\operatorname{col}(M) = \operatorname{row}(M^T)$. Applying this to $M = A^T A$ and using part ($b$) for the matrix $A^T$,
$$
\operatorname{col}(A^T A) = \operatorname{row}((A^T A)^T) = \operatorname{row}(A A^T) = \operatorname{row}(A^T)
$$
because $(A^T)^T (A^T) = A A^T$. But $\operatorname{row}(A^T) = \operatorname{col}(A)$. Therefore $\operatorname{col}(A^T A) = \operatorname{col}(A^T)$, which is part ($c$).
