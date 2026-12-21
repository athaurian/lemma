---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 65
question_label: "4.8 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(j) determine whether the statement is true or false, and justify your answer.

(a) Either the row vectors or the column vectors of a square matrix are linearly independent.

(b) A matrix with linearly independent row vectors and linearly independent column vectors is square.

(c) The nullity of a nonzero $m \times n$ matrix is at most $m$.

(d) Adding one additional column to a matrix increases its rank by one.

(e) The nullity of a square matrix with linearly dependent rows is at least one.

(f) If $A$ is square and $A\mathbf{x} = \mathbf{b}$ is inconsistent for some vector $\mathbf{b}$, then the nullity of $A$ is zero.

(g) If a matrix $A$ has more rows than columns, then the dimension of the row space is greater than the dimension of the column space.

(h) If $\operatorname{rank}(A^T) = \operatorname{rank}(A)$, then $A$ is square.

(i) There is no $3 \times 3$ matrix whose row space and null space are both lines in 3-space.

(j) If $V$ is a subspace of $\mathbb{R}^n$ and $W$ is a subspace of $V$, then $W^{\perp}$ is a subspace of $V^{\perp}$.

## Hint

For a false statement, give one counterexample. For a true statement, argue from rank-nullity or from the definitions.

## Solution

**(a) False.** The zero matrix is square, but neither its rows nor its columns are linearly independent.

**(b) True.** If the rows are independent, the rank equals the number of rows, and if the columns are independent it equals the number of columns, so the two are equal.

**(c) False.** For $A = \begin{bmatrix} 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$ we have $m = 2$ but nullity $4 > 2$.

**(d) False.** Adding a column that is a combination of the existing ones leaves the rank unchanged, for example adding $(1, 0)$ to $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$.

**(e) True.** Linearly dependent rows mean $\operatorname{rank}(A) < n$, so nullity $= n - \operatorname{rank}(A) \ge 1$.

**(f) False.** If $A\mathbf{x} = \mathbf{b}$ is inconsistent for some $\mathbf{b}$, then $A$ is not invertible, so its nullity is at least one. For example $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\mathbf{b} = (0, 1)$.

**(g) False.** The row and column spaces always have the same dimension, the rank. For $A = \begin{bmatrix} 1 & 0 \\ 2 & 0 \\ 3 & 0 \end{bmatrix}$ both have dimension 1.

**(h) False.** $\operatorname{rank}(A^T) = \operatorname{rank}(A)$ holds for every matrix. For example $\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}$ has rank 2 and is not square.

**(i) True.** If the row space of a $3 \times 3$ matrix is a line, its rank is 1, so its nullity is $3 - 1 = 2$ and the null space is a plane, not a line.

**(j) False.** If $W \subseteq V$, then $V^{\perp} \subseteq W^{\perp}$, the opposite inclusion. For example in $\mathbb{R}^2$ take $V = \operatorname{span}\{(1, 0)\}$ and $W = \{\mathbf{0}\}$: then $W^{\perp} = \mathbb{R}^2$ is not a subspace of $V^{\perp} = \operatorname{span}\{(0, 1)\}$.
