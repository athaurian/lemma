---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q113.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 73 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, use the inversion algorithm to find the inverse of the matrix (if the inverse exists).

$$\begin{bmatrix}2&-4&0&0\\1&2&12&0\\0&0&2&0\\0&-1&-4&-5\end{bmatrix}$$

## Hint

Adjoin the identity matrix and reduce $[A\mid I]$ to $[I\mid A^{-1}]$.

## Solution

The determinant is $-80\neq0$, and the inversion algorithm gives
$$A^{-1}=\begin{bmatrix}\frac14&\frac12&-3&0\\-\frac18&\frac14&-\frac32&0\\0&0&\frac12&0\\\frac{1}{40}&-\frac{1}{20}&-\frac{1}{10}&-\frac15\end{bmatrix}.$$
