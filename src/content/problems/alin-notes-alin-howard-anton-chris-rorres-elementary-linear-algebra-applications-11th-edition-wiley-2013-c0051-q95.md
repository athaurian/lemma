---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q95.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 72 / book p. 58)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, determine whether the given matrix is elementary.

(a) $\begin{bmatrix}1&0\\-5&1\end{bmatrix}$
(b) $\begin{bmatrix}-5&1\\1&0\end{bmatrix}$
(c) $\begin{bmatrix}1&1&0\\0&0&1\\0&0&0\end{bmatrix}$
(d) $\begin{bmatrix}2&0&0&2\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}$

## Hint

A matrix is elementary when it is obtained from an identity matrix by one single elementary row operation.

## Solution

(a) Elementary: add $-5$ times row 1 of $I_2$ to row 2.

(b) Not elementary: it is not the result of one row operation on $I_2$.

(c) Not elementary: it has a row of zeros, while an identity matrix does not, and one row operation cannot create a zero row.

(d) Not elementary: row 1 is multiplied by $2$ and also has a $2$ in column 4, which requires more than one row operation.
