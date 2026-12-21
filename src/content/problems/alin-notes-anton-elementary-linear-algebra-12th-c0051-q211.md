---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q211"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 48
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)–(m) determine whether the statement is true or false, and justify your answer.

(a) The transpose of a diagonal matrix is a diagonal matrix.

(b) The transpose of an upper triangular matrix is an upper triangular matrix.

(c) The sum of an upper triangular matrix and a lower triangular matrix is a diagonal matrix.

(d) All entries of a symmetric matrix are determined by the entries occurring on and above the main diagonal.

(e) All entries of an upper triangular matrix are determined by the entries occurring on and above the main diagonal.

(f) The inverse of an invertible lower triangular matrix is an upper triangular matrix.

(g) A diagonal matrix is invertible if and only if all of its diagonal entries are positive.

(h) The sum of a diagonal matrix and a lower triangular matrix is a lower triangular matrix.

(i) A matrix that is both symmetric and upper triangular must be a diagonal matrix.

(j) If $A$ and $B$ are $n\times n$ matrices such that $A+B$ is symmetric, then $A$ and $B$ are symmetric.

(k) If $A$ and $B$ are $n\times n$ matrices such that $A+B$ is upper triangular, then $A$ and $B$ are upper triangular.

(l) If $A^2$ is a symmetric matrix, then $A$ is a symmetric matrix.

(m) If $kA$ is a symmetric matrix for some $k\neq0$, then $A$ is a symmetric matrix.

## Hint

Check each claim against the definitions of transpose, triangular and symmetric matrix, and look for small counterexamples before believing a statement.

## Solution

(a) True. A diagonal matrix equals its transpose.

(b) False. The transpose of an upper triangular matrix is lower triangular (they coincide only for diagonal matrices).

(c) False. For example $\begin{bmatrix}1&1\\0&0\end{bmatrix}+\begin{bmatrix}0&0\\1&1\end{bmatrix}=\begin{bmatrix}1&1\\1&1\end{bmatrix}$, which is not diagonal.

(d) True. Symmetry means $a_{ij}=a_{ji}$, so every entry below the diagonal is the mirror image of one above it.

(e) True. Every entry below the diagonal of an upper triangular matrix is zero, so the entries on and above the diagonal determine the whole matrix.

(f) False. By Theorem 1.7.1(d) the inverse of an invertible lower triangular matrix is lower triangular.

(g) False. A diagonal matrix is invertible if and only if all of its diagonal entries are nonzero. For instance $\operatorname{diag}(-1)$ is invertible although its entry is negative.

(h) True. A diagonal matrix is lower triangular, and the sum of two lower triangular matrices is lower triangular.

(i) True. If $A$ is upper triangular and $i<j$, then $a_{ji}=0$, and symmetry gives $a_{ij}=a_{ji}=0$. So every entry above the diagonal is zero and $A$ is diagonal.

(j) False. For $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ and $B=\begin{bmatrix}0&0\\1&0\end{bmatrix}$, the sum $A+B=\begin{bmatrix}0&1\\1&0\end{bmatrix}$ is symmetric, but $A$ and $B$ are not symmetric.

(k) False. For $A=\begin{bmatrix}0&0\\1&0\end{bmatrix}$ and $B=\begin{bmatrix}0&0\\-1&0\end{bmatrix}$, the sum $A+B=0$ is upper triangular, but neither $A$ nor $B$ is upper triangular.

(l) False. For $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ we have $A^2=0$, which is symmetric, but $A$ is not symmetric.

(m) True. Since $(kA)^T=kA^T$ and $kA$ is symmetric, $kA^T=kA$. Because $k\neq0$, it follows that $A^T=A$.
