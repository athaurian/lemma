---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 34
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) The product of two elementary matrices of the same size must be an elementary matrix.

(b) Every elementary matrix is invertible.

(c) If $A$ and $B$ are row equivalent, and if $B$ and $C$ are row equivalent, then $A$ and $C$ are row equivalent.

(d) If $A$ is an $n\times n$ matrix that is not invertible, then the linear system $A\mathbf{x}=0$ has infinitely many solutions.

(e) If $A$ is an $n\times n$ matrix that is not invertible, then the matrix obtained by interchanging two rows of $A$ cannot be invertible.

(f) If $A$ is invertible and a multiple of the first row of $A$ is added to the second row, then the resulting matrix is invertible.

(g) An expression of an invertible matrix $A$ as a product of elementary matrices is unique.

## Hint

Use the equivalence theorem for invertible matrices and look for counterexamples.

## Solution

(a) False. $\begin{bmatrix}2&0\\0&1\end{bmatrix}\begin{bmatrix}1&0\\0&2\end{bmatrix}=\begin{bmatrix}2&0\\0&2\end{bmatrix}$ is not elementary, since it needs two row operations from $I_2$.

(b) True. Theorem 1.5.2: the inverse row operation gives an elementary inverse.

(c) True. Row equivalence is an equivalence relation, so it is transitive.

(d) True. $A$ not invertible means $A\mathbf{x}=0$ has a nontrivial solution, and a homogeneous system with a nontrivial solution has infinitely many solutions.

(e) True. Interchanging two rows is an elementary operation, so the new matrix is row equivalent to $A$ and has the same invertibility.

(f) True. The operation is elementary, hence invertible, so it preserves invertibility.

(g) False. For example, $I_2=\begin{bmatrix}2&0\\0&1\end{bmatrix}\begin{bmatrix}\frac12&0\\0&1\end{bmatrix}$ and $I_2=\begin{bmatrix}3&0\\0&1\end{bmatrix}\begin{bmatrix}\frac13&0\\0&1\end{bmatrix}$ are two different factorizations.
