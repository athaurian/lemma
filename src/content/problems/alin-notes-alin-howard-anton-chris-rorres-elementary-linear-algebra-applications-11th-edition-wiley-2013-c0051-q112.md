---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 18
question_label: "16"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q112.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 73 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, use the inversion algorithm to find the inverse of the matrix (if the inverse exists).

$$A=\begin{bmatrix}1&0&0&0\\1&3&0&0\\1&3&5&0\\1&3&5&7\end{bmatrix}$$

## Hint

Adjoin the identity matrix and reduce $[A\mid I]$ to $[I\mid A^{-1}]$.

## Solution

$$A^{-1}=\begin{bmatrix}1&0&0&0\\-\frac13&\frac13&0&0\\0&-\frac15&\frac15&0\\0&0&-\frac17&\frac17\end{bmatrix}$$
