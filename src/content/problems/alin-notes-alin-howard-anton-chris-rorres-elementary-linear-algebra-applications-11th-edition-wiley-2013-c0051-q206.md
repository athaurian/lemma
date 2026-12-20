---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q206"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 48
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 88 / book p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In parts (a)-(m) determine whether the statement is true or false, and justify your answer.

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

Use the definitions, and for the false statements give a counterexample.

## Solution

(a) True. A diagonal matrix equals its transpose up to the same zero pattern, so the transpose is diagonal.

(b) False. The transpose of an upper triangular matrix is lower triangular (not upper, unless it is diagonal).

(c) False. $\begin{bmatrix}1&1\\0&0\end{bmatrix}+\begin{bmatrix}0&0\\1&1\end{bmatrix}=\begin{bmatrix}1&1\\1&1\end{bmatrix}$ is not diagonal.

(d) True. Symmetry forces $a_{ji}=a_{ij}$ for entries below the diagonal.

(e) True. For an upper triangular matrix, all entries below the diagonal are zero.

(f) False. It is lower triangular (Theorem 1.7.1(d)).

(g) False. It is invertible if and only if all diagonal entries are nonzero (negative entries are allowed, e.g. $\operatorname{diag}(-1)$).

(h) True. A diagonal matrix is lower triangular, and the sum of lower triangular matrices is lower triangular.

(i) True. If $A$ is upper triangular, $a_{ij}=0$ for $i>j$, and symmetry gives $a_{ij}=a_{ji}=0$ for $i<j$ as well, so only diagonal entries can be nonzero.

(j) False. $A=\begin{bmatrix}1&1\\0&0\end{bmatrix}$, $B=\begin{bmatrix}0&0\\1&1\end{bmatrix}$ have symmetric sum $\begin{bmatrix}1&1\\1&1\end{bmatrix}$ but neither is symmetric.

(k) False. Take $A=\begin{bmatrix}1&0\\1&0\end{bmatrix}$ and $B=\begin{bmatrix}0&1\\0&1\end{bmatrix}$. Their sum $\begin{bmatrix}1&1\\1&1\end{bmatrix}$ is not upper triangular, although $B$ is upper triangular.

(l) False. $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ is not symmetric, but $A^2=0$ is symmetric.

(m) True. $(kA)^T=kA^T$ and $k\neq0$, so $kA^T=kA$ implies $A^T=A$.
