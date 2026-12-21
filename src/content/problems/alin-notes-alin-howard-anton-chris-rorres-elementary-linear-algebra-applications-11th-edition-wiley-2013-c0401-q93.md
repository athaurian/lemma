---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q93.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-6, find the characteristic equation of the given symmetric matrix, and then by inspection determine the dimensions of the eigenspaces.

3. $\begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$

## Hint

Every row sums to 3, so $3$ is an eigenvalue. The rank is 1, so $0$ has multiplicity 2.

## Solution

The matrix has rank 1 (all rows are equal), so $\lambda = 0$ is an eigenvalue of multiplicity 2. Also $A(1,1,1)^T = (3,3,3)^T$, so $\lambda = 3$ is an eigenvalue. Hence
$$\det(\lambda I - A) = \lambda^2(\lambda - 3) = 0.$$
The eigenspaces have dimensions 2 (for $\lambda = 0$) and 1 (for $\lambda = 3$).
