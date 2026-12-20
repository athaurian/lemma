---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 14
question_label: "12"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q108.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 73 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, use the inversion algorithm to find the inverse of the matrix (if the inverse exists).

$$A=\begin{bmatrix}\frac15&\frac15&-\frac25\\\frac25&-\frac35&-\frac3{10}\\\frac15&-\frac45&\frac1{10}\end{bmatrix}$$

## Hint

Adjoin the identity matrix and reduce $[A\mid I]$ to $[I\mid A^{-1}]$.

## Solution

The determinant is $0$, so the matrix is not invertible: the inversion algorithm produces a row of zeros on the left side of $[A\mid I]$.
