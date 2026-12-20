---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q114.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 73 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, use the inversion algorithm to find the inverse of the matrix (if the inverse exists).

$$\begin{bmatrix}0&0&2&0\\1&0&0&1\\0&-1&3&0\\2&1&5&-3\end{bmatrix}$$

## Hint

Adjoin the identity matrix and reduce $[A\mid I]$ to $[I\mid A^{-1}]$.

## Solution

The determinant is $10\neq0$, and the inversion algorithm gives
$$A^{-1}=\begin{bmatrix}-\frac45&\frac35&\frac15&\frac15\\\frac32&0&-1&0\\\frac12&0&0&0\\\frac45&\frac25&-\frac15&-\frac15\end{bmatrix}.$$
