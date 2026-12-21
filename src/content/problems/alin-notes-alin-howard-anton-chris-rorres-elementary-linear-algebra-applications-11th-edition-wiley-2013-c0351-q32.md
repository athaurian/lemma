---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 357 / book p. 343)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $b \neq 0$, then
$$A = \begin{bmatrix} a & b \\ 0 & a \end{bmatrix}$$
is not diagonalizable.

## Hint

The only eigenvalue is $a$. Compare the dimension of its eigenspace with the size of the matrix.

## Solution

The characteristic polynomial is
$$\det(\lambda I - A) = (\lambda - a)^2,$$
so $a$ is the only eigenvalue, with algebraic multiplicity $2$.

The eigenspace corresponding to $a$ is the null space of
$$A - aI = \begin{bmatrix} 0 & b \\ 0 & 0 \end{bmatrix}.$$
Since $b \neq 0$, this matrix has rank $1$, so its null space has dimension $2 - 1 = 1$.

A $2 \times 2$ matrix is diagonalizable exactly when it has $2$ linearly independent eigenvectors. Here the eigenspace has dimension $1 < 2$, so $A$ is not diagonalizable.

Equivalently, if $A$ were diagonalizable, then $A = P\begin{bmatrix} a & 0 \\ 0 & a \end{bmatrix}P^{-1} = aI$, which is false because $b \neq 0$.
