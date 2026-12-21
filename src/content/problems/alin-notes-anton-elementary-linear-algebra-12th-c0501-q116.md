---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
references:
  - kind: problem
    label: "Exercise 10"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q107"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 533)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Proofs.

Prove: If $A$ is any $n \times n$ matrix, then $A$ can be factored as $A = PLU$, where $L$ is lower triangular, $U$ is upper triangular, and $P$ can be obtained by interchanging the rows of $I_n$ appropriately. [Hint: Let $U$ be a row echelon form of $A$, and let all row interchanges required in the reduction of $A$ to $U$ be performed first.]

## Hint

Follow the hint: perform every needed row interchange first, then reduce the result to $U$ without interchanges.

## Solution

Let $U$ be a row echelon form of $A$. Reduction of $A$ to $U$ needs certain row interchanges. Perform all of them first, building their product $P$ (a permutation matrix, which is $I_n$ with rows interchanged). The resulting matrix $PA$ can now be reduced to $U$ by Gaussian elimination without further row interchanges, so by Theorem 9.1.1 it has an $LU$-decomposition:

$$PA = LU, \quad L \text{ unit lower triangular}, \ U \text{ upper triangular}.$$

Because $P$ is a permutation matrix, $P^{-1} = P^T$ is again a permutation matrix. Multiplying by $P^{-1}$:

$$A = P^{-1}LU = PLU,$$

renaming $P^{-1}$ as $P$. This is the required decomposition.
