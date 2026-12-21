---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q95.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-6, find the characteristic equation of the given symmetric matrix, and then by inspection determine the dimensions of the eigenspaces.

5. $\begin{bmatrix} 4 & 4 & 0 & 0 \\ 4 & 4 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$

## Hint

Only the top-left $2 \times 2$ block is nonzero, and it has rank 1.

## Solution

The matrix has rank 1: its first two rows are equal and the rest are zero. Hence $\lambda = 0$ has multiplicity 3. Also
$$A\begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \end{bmatrix} = \begin{bmatrix} 8 \\ 8 \\ 0 \\ 0 \end{bmatrix} = 8\begin{bmatrix} 1 \\ 1 \\ 0 \\ 0 \end{bmatrix},$$
so $\lambda = 8$ is an eigenvalue. Thus
$$\det(\lambda I - A) = \lambda^3(\lambda - 8) = 0,$$
with eigenspace dimensions 3 (for $\lambda = 0$) and 1 (for $\lambda = 8$).
