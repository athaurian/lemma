---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q225"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q225.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 96 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-18, find the standard matrix for the transformation and use it to compute $T(\mathbf{x})$. Check your result by substituting directly in the formula for $T$.

(a) $T(x_1,x_2)=(2x_1-x_2,\ x_1+x_2)$; $\mathbf{x}=(-2,2)$

(b) $T(x_1,x_2,x_3)=(x_1,\ x_2-x_3,\ x_2)$; $\mathbf{x}=(1,0,5)$

## Hint

The standard matrix has columns $T(\mathbf{e}_j)$.

## Solution

(a) $A=\begin{bmatrix}2&-1\\1&1\end{bmatrix}$ and $T(-2,2)=A\begin{bmatrix}-2\\2\end{bmatrix}=\begin{bmatrix}-6\\0\end{bmatrix}$. Directly, $T(-2,2)=(-4-2,\ -2+2)=(-6,0)$.

(b) $A=\begin{bmatrix}1&0&0\\0&1&-1\\0&1&0\end{bmatrix}$ and $T(1,0,5)=A\begin{bmatrix}1\\0\\5\end{bmatrix}=\begin{bmatrix}1\\-5\\0\end{bmatrix}$. Directly, $T(1,0,5)=(1,\ 0-5,\ 0)=(1,-5,0)$.
