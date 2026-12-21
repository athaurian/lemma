---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q103.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

13. $A = \begin{bmatrix} -7 & 24 & 0 & 0 \\ 24 & 7 & 0 & 0 \\ 0 & 0 & -7 & 24 \\ 0 & 0 & 24 & 7 \end{bmatrix}$

## Hint

The matrix is block diagonal with two copies of $\begin{bmatrix} -7 & 24 \\ 24 & 7 \end{bmatrix}$, whose eigenvalues are $25$ and $-25$.

## Solution

Each $2 \times 2$ block $B = \begin{bmatrix} -7 & 24 \\ 24 & 7 \end{bmatrix}$ has characteristic polynomial $\lambda^2 - 625$, so its eigenvalues are $25$ and $-25$ with unit eigenvectors $\frac{1}{5}(4,3)$ and $\frac{1}{5}(-3,4)$. Hence
$$P = \begin{bmatrix} -\frac{4}{5} & 0 & \frac{3}{5} & 0 \\ \frac{3}{5} & 0 & \frac{4}{5} & 0 \\ 0 & -\frac{4}{5} & 0 & \frac{3}{5} \\ 0 & \frac{3}{5} & 0 & \frac{4}{5} \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} -25 & 0 & 0 & 0 \\ 0 & -25 & 0 & 0 \\ 0 & 0 & 25 & 0 \\ 0 & 0 & 0 & 25 \end{bmatrix}.$$
