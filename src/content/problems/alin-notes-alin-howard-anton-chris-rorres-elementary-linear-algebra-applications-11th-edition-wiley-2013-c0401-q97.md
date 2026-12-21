---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q97.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

7. $A = \begin{bmatrix} 6 & 2\sqrt{3} \\ 2\sqrt{3} & 7 \end{bmatrix}$

## Hint

Orthonormalize an eigenvector basis for each eigenvalue, then use $P^{-1}AP = P^TAP$.

## Solution

The characteristic equation is $(\lambda - 10)(\lambda - 3) = 0$. Unit eigenvectors are
$$\lambda = 3: \quad \frac{1}{\sqrt{7}}\begin{bmatrix} -2 \\ \sqrt{3} \end{bmatrix}, \qquad \lambda = 10: \quad \frac{1}{\sqrt{7}}\begin{bmatrix} \sqrt{3} \\ 2 \end{bmatrix}.$$
Thus
$$P = \frac{1}{\sqrt{7}}\begin{bmatrix} -2 & \sqrt{3} \\ \sqrt{3} & 2 \end{bmatrix}, \qquad P^{-1}AP = P^TAP = \begin{bmatrix} 3 & 0 \\ 0 & 10 \end{bmatrix}.$$
