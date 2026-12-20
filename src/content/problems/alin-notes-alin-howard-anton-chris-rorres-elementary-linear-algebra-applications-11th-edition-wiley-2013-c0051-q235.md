---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q235"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q235.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 97 / book p. 83)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, the images of the standard basis vectors for $R^3$ are given for a linear transformation $T:R^3\to R^3$. Find the standard matrix for the transformation, and find $T(\mathbf{x})$.
$$T(\mathbf{e}_1)=\begin{bmatrix}2\\1\\3\end{bmatrix},\quad T(\mathbf{e}_2)=\begin{bmatrix}-3\\-1\\0\end{bmatrix},\quad T(\mathbf{e}_3)=\begin{bmatrix}1\\0\\2\end{bmatrix};\quad\mathbf{x}=\begin{bmatrix}3\\2\\1\end{bmatrix}$$

## Hint

The standard matrix has $T(\mathbf{e}_1),T(\mathbf{e}_2),T(\mathbf{e}_3)$ as columns.

## Solution

$$A=\begin{bmatrix}2&-3&1\\1&-1&0\\3&0&2\end{bmatrix},\quad T(\mathbf{x})=A\begin{bmatrix}3\\2\\1\end{bmatrix}=3\begin{bmatrix}2\\1\\3\end{bmatrix}+2\begin{bmatrix}-3\\-1\\0\end{bmatrix}+\begin{bmatrix}1\\0\\2\end{bmatrix}=\begin{bmatrix}1\\1\\11\end{bmatrix}.$$
