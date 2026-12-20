---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q151.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 81 / book p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, solve the matrix equation for $X$.
$$\begin{bmatrix}-2&0&1\\0&-1&-1\\1&1&-4\end{bmatrix}X=\begin{bmatrix}4&3&2&1\\6&7&8&9\\1&3&7&9\end{bmatrix}$$

## Hint

The coefficient matrix has determinant $-9$, so $X=A^{-1}B$.

## Solution

Since $\det A=-9\neq0$, the coefficient matrix is invertible and $X=A^{-1}B$:
$$X=\begin{bmatrix}-3&-\frac{25}{9}&-\frac{25}{9}&-\frac{23}{9}\\-4&-\frac{40}{9}&-\frac{40}{9}&-\frac{44}{9}\\-2&-\frac{23}{9}&-\frac{32}{9}&-\frac{37}{9}\end{bmatrix}.$$
