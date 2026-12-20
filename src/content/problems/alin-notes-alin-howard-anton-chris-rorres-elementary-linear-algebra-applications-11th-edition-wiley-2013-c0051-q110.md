---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 16
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q110.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 73 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, use the inversion algorithm to find the inverse of the matrix (if the inverse exists).

$$A=\begin{bmatrix}\sqrt2&3\sqrt2&0\\-4\sqrt2&\sqrt2&0\\0&0&1\end{bmatrix}$$

## Hint

Adjoin the identity matrix and reduce $[A\mid I]$ to $[I\mid A^{-1}]$.

## Solution

$$A^{-1}=\begin{bmatrix}\frac{\sqrt2}{26}&-\frac{3\sqrt2}{26}&0\\\frac{2\sqrt2}{13}&\frac{\sqrt2}{26}&0\\0&0&1\end{bmatrix}$$
