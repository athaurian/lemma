---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q98.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

8. $A = \begin{bmatrix} 3 & 1 \\ 1 & 3 \end{bmatrix}$

## Hint

Eigenvalues are 4 and 2 with eigenvectors $(1,1)$ and $(-1,1)$.

## Solution

The characteristic equation is $(\lambda - 4)(\lambda - 2) = 0$. Unit eigenvectors are $\frac{1}{\sqrt{2}}(1,1)$ for $\lambda = 4$ and $\frac{1}{\sqrt{2}}(-1,1)$ for $\lambda = 2$. Hence
$$P = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 & 1 \\ 1 & 1 \end{bmatrix}, \qquad P^{-1}AP = P^TAP = \begin{bmatrix} 2 & 0 \\ 0 & 4 \end{bmatrix}.$$
