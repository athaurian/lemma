---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q150.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 80 / book p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, solve the matrix equation for $X$.
$$\begin{bmatrix}1&-1&1\\2&3&0\\0&2&-1\end{bmatrix}X=\begin{bmatrix}2&-1&5&7&8\\4&0&-3&0&1\\3&5&-7&2&1\end{bmatrix}$$

## Hint

The coefficient matrix has determinant $-1$, so $X=A^{-1}B$.

## Solution

Since $\det A=-1\neq0$, the coefficient matrix is invertible and $X=A^{-1}B$:
$$X=\begin{bmatrix}11&12&-3&27&26\\-6&-8&1&-18&-17\\-15&-21&9&-38&-35\end{bmatrix}.$$
