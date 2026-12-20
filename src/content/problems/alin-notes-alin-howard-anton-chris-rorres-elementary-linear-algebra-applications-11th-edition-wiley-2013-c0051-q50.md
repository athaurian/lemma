---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q50.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, use the given information to find $A$.
$$A^{-1}=\begin{bmatrix}2&-1\\3&5\end{bmatrix}$$

## Hint

$A$ is the inverse of the given matrix.

## Solution

The given matrix has determinant $10+3=13$, so
$$A=(A^{-1})^{-1}=\frac{1}{13}\begin{bmatrix}5&1\\-3&2\end{bmatrix}=\begin{bmatrix}\frac{5}{13}&\frac{1}{13}\\-\frac{3}{13}&\frac{2}{13}\end{bmatrix}.$$
