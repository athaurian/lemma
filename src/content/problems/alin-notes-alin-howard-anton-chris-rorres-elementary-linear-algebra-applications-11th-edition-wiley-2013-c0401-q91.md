---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q91.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-6, find the characteristic equation of the given symmetric matrix, and then by inspection determine the dimensions of the eigenspaces.

1. $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$

## Hint

Solve $\det(\lambda I - A) = 0$ and use that a symmetric matrix has eigenspace dimensions equal to the eigenvalue multiplicities.

## Solution

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 1 & -2 \\ -2 & \lambda - 4 \end{vmatrix} = \lambda^2 - 5\lambda = \lambda(\lambda - 5) = 0.$$
The eigenvalues are $\lambda = 5$ and $\lambda = 0$, each of multiplicity 1. Since $A$ is symmetric, each eigenspace has dimension 1.
