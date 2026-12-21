---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q96.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-6, find the characteristic equation of the given symmetric matrix, and then by inspection determine the dimensions of the eigenspaces.

6. $\begin{bmatrix} 2 & -1 & 0 & 0 \\ -1 & 2 & 0 & 0 \\ 0 & 0 & 2 & -1 \\ 0 & 0 & -1 & 2 \end{bmatrix}$

## Hint

The matrix is block diagonal with two copies of $\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}$, whose eigenvalues are 1 and 3.

## Solution

The matrix is block diagonal with two identical blocks $B = \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}$. Since $\det(\lambda I - B) = (\lambda - 2)^2 - 1 = (\lambda - 1)(\lambda - 3)$, each block contributes eigenvalues $3$ and $1$, and the determinant is the product of the two block determinants:
$$\det(\lambda I - A) = (\lambda - 3)^2(\lambda - 1)^2 = 0.$$
The eigenspaces for $\lambda = 3$ and $\lambda = 1$ both have dimension 2.
