---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 20
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "true-false"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 533)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(a) Every square matrix has an $LU$-decomposition.

(b) If a square matrix $A$ is row equivalent to an upper triangular matrix $U$, then $A$ has an $LU$-decomposition.

(c) If $L_1, L_2, \ldots, L_k$ are $n \times n$ lower triangular matrices, then the product $L_1L_2 \cdots L_k$ is lower triangular.

(d) If an invertible matrix $A$ has an $LU$-decomposition, then $A$ has a unique $LDU$-decomposition.

(e) Every square matrix has a $PLU$-decomposition.

## Hint

Recall that an $LU$-decomposition requires elimination without row interchanges, while row equivalence allows interchanges.

## Solution

(a) False. $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ has no $LU$-decomposition (see Exercise 10).

(b) False. $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ is row equivalent to $I$ (upper triangular), but it has no $LU$-decomposition.

(c) True. The product of lower triangular matrices is lower triangular: the $(i,j)$-entry of a product of two lower triangular matrices is a sum of products $a_{ik}b_{kj}$ that vanishes when $i < j$.

(d) True. If $A$ is invertible and $A = LU$ with $L$ unit lower and $U$ upper triangular, then $\det U = \det A \neq 0$, so all diagonal entries of $U$ are nonzero. Writing $D = \operatorname{diag}(U)$ and replacing $U$ by $D^{-1}U$ gives $A = LDU$ with both triangular factors unit, and the factorization is unique by the same argument as in Exercise 18.

(e) True. This is Exercise 19.
