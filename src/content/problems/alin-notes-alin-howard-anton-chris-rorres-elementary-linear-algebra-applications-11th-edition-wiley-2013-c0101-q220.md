---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q220"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "T2"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

We know from Exercise 39 that if $A$ is a square matrix then $\det(A^{T}A) = \det(AA^{T})$. By experimenting, make a conjecture as to whether this is true if $A$ is not square.

## Hint

For a non-square $A$ the products $A^{T}A$ and $AA^{T}$ have different sizes. Try a $2 \times 3$ matrix and compare both determinants.

## Solution

For a non-square $A$ the two products have different sizes: if $A$ is $m \times n$, then $A^{T}A$ is $n \times n$ and $AA^{T}$ is $m \times m$. (The identity in the statement is Exercise 37 of this set.)

Experiment with
$$A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}.$$
Then
$$AA^{T} = \begin{bmatrix} 14 & 32 \\ 32 & 77 \end{bmatrix}, \qquad \det(AA^{T}) = 14 \cdot 77 - 32^{2} = 1078 - 1024 = 54,$$
while $A^{T}A$ is
$$\begin{bmatrix} 17 & 22 & 27 \\ 22 & 29 & 36 \\ 27 & 36 & 45 \end{bmatrix}, \qquad \det(A^{T}A) = 0,$$
since its third row equals its second row minus its first row. So $\det(A^{T}A) \neq \det(AA^{T})$ here.

Conjecture: the identity is false for non-square matrices in general. If $m < n$, then $A^{T}A$ is $n \times n$ with rank at most $m < n$, so $\det(A^{T}A) = 0$, while $\det(AA^{T})$ can be positive. In general the equality holds exactly when $A$ has rank less than $\min(m, n)$, in which case both determinants are $0$.
