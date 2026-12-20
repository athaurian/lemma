---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q223"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q223.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 96 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

Find the standard matrix for the transformation $T:R^4\to R^2$ defined by
$$\begin{aligned}w_1&=2x_1+3x_2-5x_3-x_4\\w_2&=x_1-5x_2+2x_3-3x_4\end{aligned}$$
and then compute $T(1,-1,2,4)$ by directly substituting in the equations and then by matrix multiplication.

## Hint

Build the coefficient matrix, then multiply it by $\begin{bmatrix}1&-1&2&4\end{bmatrix}^T$.

## Solution

The standard matrix is $A=\begin{bmatrix}2&3&-5&-1\\1&-5&2&-3\end{bmatrix}$. Directly,
$$T(1,-1,2,4)=(2-3-10-4,\ 1+5+4-12)=(-15,-2),$$
and
$$A\begin{bmatrix}1\\-1\\2\\4\end{bmatrix}=\begin{bmatrix}-15\\-2\end{bmatrix},$$
which agrees.
