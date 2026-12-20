---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q224"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q224.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 96 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-18, find the standard matrix for the transformation and use it to compute $T(\mathbf{x})$. Check your result by substituting directly in the formula for $T$.

(a) $T(x_1,x_2)=(-x_1+x_2,\ x_2)$; $\mathbf{x}=(-1,4)$

(b) $T(x_1,x_2,x_3)=(2x_1-x_2+x_3,\ x_2+x_3,\ 0)$; $\mathbf{x}=(2,1,-3)$

## Hint

The standard matrix has columns $T(\mathbf{e}_j)$.

## Solution

(a) $A=\begin{bmatrix}-1&1\\0&1\end{bmatrix}$ and $T(-1,4)=A\begin{bmatrix}-1\\4\end{bmatrix}=\begin{bmatrix}5\\4\end{bmatrix}$. Directly, $T(-1,4)=(1+4,4)=(5,4)$.

(b) $A=\begin{bmatrix}2&-1&1\\0&1&1\\0&0&0\end{bmatrix}$ and $T(2,1,-3)=A\begin{bmatrix}2\\1\\-3\end{bmatrix}=\begin{bmatrix}0\\-2\\0\end{bmatrix}$. Directly, $T(2,1,-3)=(4-1-3,\ 1-3,\ 0)=(0,-2,0)$.
