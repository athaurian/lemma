---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q48.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, use the given information to find $A$.
$$(5A^T)^{-1}=\begin{bmatrix}-3&-1\\5&2\end{bmatrix}$$

## Hint

Take inverses of both sides, transpose, and divide by $5$.

## Solution

Since $(5A^T)^{-1}=\frac15(A^T)^{-1}=\frac15(A^{-1})^T$, we get
$$(A^{-1})^T=5\begin{bmatrix}-3&-1\\5&2\end{bmatrix}=\begin{bmatrix}-15&-5\\25&10\end{bmatrix},\quad A^{-1}=\begin{bmatrix}-15&25\\-5&10\end{bmatrix}.$$
The determinant is $-150+125=-25$, so
$$A=\frac{1}{-25}\begin{bmatrix}10&-25\\5&-15\end{bmatrix}=\begin{bmatrix}-\frac25&1\\-\frac15&\frac35\end{bmatrix}.$$
