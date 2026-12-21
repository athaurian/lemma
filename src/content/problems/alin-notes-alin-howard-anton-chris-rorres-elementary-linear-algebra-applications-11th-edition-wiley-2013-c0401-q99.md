---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q99.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

9. $A = \begin{bmatrix} -2 & 0 & -36 \\ 0 & -3 & 0 \\ -36 & 0 & -23 \end{bmatrix}$

## Hint

The middle coordinate is decoupled. For the $2 \times 2$ block involving $x_1, x_3$, find the eigenvalues $-50$ and $25$.

## Solution

The characteristic equation is $(\lambda - 25)(\lambda + 3)(\lambda + 50) = 0$. Unit eigenvectors are
$$\lambda = -50: \frac{1}{5}\begin{bmatrix} 3 \\ 0 \\ 4 \end{bmatrix}, \qquad \lambda = -3: \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \qquad \lambda = 25: \frac{1}{5}\begin{bmatrix} -4 \\ 0 \\ 3 \end{bmatrix}.$$
Hence
$$P = \begin{bmatrix} \frac{3}{5} & 0 & -\frac{4}{5} \\ 0 & 1 & 0 \\ \frac{4}{5} & 0 & \frac{3}{5} \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} -50 & 0 & 0 \\ 0 & -3 & 0 \\ 0 & 0 & 25 \end{bmatrix}.$$
