---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 34
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 74 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) The product of two elementary matrices of the same size must be an elementary matrix.

(b) Every elementary matrix is invertible.

(c) If $A$ and $B$ are row equivalent, and if $B$ and $C$ are row equivalent, then $A$ and $C$ are row equivalent.

(d) If $A$ is an $n\times n$ matrix that is not invertible, then the linear system $A\mathbf{x}=0$ has infinitely many solutions.

(e) If $A$ is an $n\times n$ matrix that is not invertible, then the matrix obtained by interchanging two rows of $A$ cannot be invertible.

(f) If $A$ is invertible and a multiple of the first row of $A$ is added to the second row, then the resulting matrix is invertible.

(g) An expression of an invertible matrix $A$ as a product of elementary matrices is unique.

## Hint

Use the properties of elementary matrices and row operations, and look for counterexamples to the false statements.

## Solution

(a) False. $\begin{bmatrix}2&0\\0&1\end{bmatrix}\begin{bmatrix}1&0\\0&2\end{bmatrix}=\begin{bmatrix}2&0\\0&2\end{bmatrix}$, which is not obtained from $I_2$ by a single row operation.

(b) True. Theorem 1.5.2: the inverse row operation produces an elementary inverse.

(c) True. Row equivalence is transitive.

(d) True. $A$ not invertible means $A\mathbf{x}=0$ has a nontrivial solution, and a homogeneous system with more than one solution has infinitely many (Theorem 1.6.1).

(e) True. Interchanging two rows is an elementary operation, and it preserves invertibility: if the swapped matrix were invertible, then swapping back would make $A$ invertible.

(f) True. Adding a multiple of one row to another is an elementary operation, so it preserves invertibility.

(g) False. For example $\begin{bmatrix}2&0\\0&1\end{bmatrix}\begin{bmatrix}1&0\\0&2\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}\begin{bmatrix}1&0\\0&1\end{bmatrix}$ gives two different factorizations of $I_2$.
