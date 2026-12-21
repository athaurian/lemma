---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 21
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q118.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 533)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology.

Technology utilities vary in how they handle $LU$-decompositions. For example, many utilities perform row interchanges to reduce roundoff error and hence produce $PLU$-decompositions, even when asked for $LU$-decompositions. See what happens when you use your utility to find an $LU$-decomposition of the matrix $A$ in Example 2.

## Hint

Compare the decomposition obtained without interchanges with the one a pivoting utility returns.

## Solution

For $A = \begin{bmatrix} 2 & 6 & 2 \\ -3 & -8 & 0 \\ 4 & 9 & 2 \end{bmatrix}$ (Example 2), elimination without row interchanges gives

$$A = \begin{bmatrix} 1 & 0 & 0 \\ -3/2 & 1 & 0 \\ 2 & -3 & 1 \end{bmatrix}\begin{bmatrix} 2 & 6 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 7 \end{bmatrix}.$$

A utility that performs partial pivoting (the usual default to control roundoff) interchanges rows and returns a $PLU$-decomposition instead, for example

$$P = \begin{bmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}, \quad L = \begin{bmatrix} 1 & 0 & 0 \\ 1/2 & 1 & 0 \\ -3/4 & -5/6 & 1 \end{bmatrix}, \quad U = \begin{bmatrix} 4 & 9 & 2 \\ 0 & 3/2 & 1 \\ 0 & 0 & 7/3 \end{bmatrix},$$

for which $PA = LU$. Thus the returned factors differ from the textbook $LU$-decomposition, and the row ordering must be checked (the permutation $P$ is part of the output).
