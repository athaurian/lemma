---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q100.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

10. $A = \begin{bmatrix} 6 & -2 \\ -2 & 3 \end{bmatrix}$

## Hint

The characteristic equation is $(\lambda - 7)(\lambda - 2) = 0$.

## Solution

The eigenvalues are $7$ and $2$. Unit eigenvectors are
$$\lambda = 2: \frac{1}{\sqrt{5}}\begin{bmatrix} 1 \\ 2 \end{bmatrix}, \qquad \lambda = 7: \frac{1}{\sqrt{5}}\begin{bmatrix} -2 \\ 1 \end{bmatrix}.$$
Hence
$$P = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 2 & 0 \\ 0 & 7 \end{bmatrix}.$$
