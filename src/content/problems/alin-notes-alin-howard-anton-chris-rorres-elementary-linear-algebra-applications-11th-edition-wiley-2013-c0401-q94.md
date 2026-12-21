---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q94.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-6, find the characteristic equation of the given symmetric matrix, and then by inspection determine the dimensions of the eigenspaces.

4. $\begin{bmatrix} 4 & 2 & 2 \\ 2 & 4 & 2 \\ 2 & 2 & 4 \end{bmatrix}$

## Hint

Each row sums to 8, and $A - 2I$ has rank 1.

## Solution

Each row sums to 8, so $A(1,1,1)^T = 8(1,1,1)^T$ and $\lambda = 8$ is an eigenvalue. The matrix $A - 2I$ has all entries equal to 2, hence rank 1, so $\lambda = 2$ has multiplicity 2. Thus
$$\det(\lambda I - A) = (\lambda - 8)(\lambda - 2)^2 = 0,$$
with eigenspace dimensions 1 (for $\lambda = 8$) and 2 (for $\lambda = 2$).
