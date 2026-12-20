---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q158"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q158.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 132)"
rubric_files: []
has_diagram: false
---

## Problem

It can be proved that if a square matrix $M$ is partitioned into block triangular form as
$$M = \begin{bmatrix} A & 0 \\ C & B \end{bmatrix} \quad \text{or} \quad M = \begin{bmatrix} A & C \\ 0 & B \end{bmatrix}$$
in which $A$ and $B$ are square, then $\det(M) = \det(A)\det(B)$. Use this result to compute the determinants of the matrices in Exercises 31 and 32.

$$M = \begin{bmatrix} 1 & 2 & 0 & 0 & 0 \\ 0 & 1 & 2 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 2 \\ 2 & 0 & 0 & 0 & 1 \end{bmatrix}$$

## Hint

Partition after the third row and column, so the top-right block is zero.

## Solution

Partition $M$ after the third row and column:
$$M = \begin{bmatrix} A & 0 \\ C & B \end{bmatrix}, \quad A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}, \quad C = \begin{bmatrix} 0 & 0 & 0 \\ 2 & 0 & 0 \end{bmatrix}.$$
Both $A$ and $B$ are upper triangular with $1$s on the diagonal, so $\det(A) = 1$ and $\det(B) = 1$. Hence
$$\det(M) = \det(A)\det(B) = 1.$$
The block $C$ does not affect the determinant.
