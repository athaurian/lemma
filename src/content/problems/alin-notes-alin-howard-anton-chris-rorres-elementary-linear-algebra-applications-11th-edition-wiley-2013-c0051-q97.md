---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q97.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 72 / book p. 58)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, find a row operation and the corresponding elementary matrix that will restore the given elementary matrix to the identity matrix.

(a) $\begin{bmatrix}1&-3\\0&1\end{bmatrix}$
(b) $\begin{bmatrix}-7&0&0\\0&1&0\\0&0&1\end{bmatrix}$
(c) $\begin{bmatrix}1&0&0\\0&1&0\\-5&0&1\end{bmatrix}$
(d) $\begin{bmatrix}0&0&1&0\\0&1&0&0\\1&0&0&0\\0&0&0&1\end{bmatrix}$

## Hint

Apply the inverse of the row operation that produced the matrix.

## Solution

(a) Add 3 times row 2 to row 1: $\begin{bmatrix}1&3\\0&1\end{bmatrix}$.

(b) Multiply row 1 by $-\frac17$: $\begin{bmatrix}-\frac17&0&0\\0&1&0\\0&0&1\end{bmatrix}$.

(c) Add 5 times row 1 to row 3: $\begin{bmatrix}1&0&0\\0&1&0\\5&0&1\end{bmatrix}$.

(d) Interchange rows 1 and 3: the same matrix $\begin{bmatrix}0&0&1&0\\0&1&0&0\\1&0&0&0\\0&0&0&1\end{bmatrix}$.
