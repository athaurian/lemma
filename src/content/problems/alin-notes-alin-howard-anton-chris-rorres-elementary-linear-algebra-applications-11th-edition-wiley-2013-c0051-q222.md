---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q222"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q222.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 96 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

Find the standard matrix for the operator $T:R^3\to R^3$ defined by
$$\begin{aligned}w_1&=3x_1+5x_2-x_3\\w_2&=4x_1-x_2+x_3\\w_3&=3x_1+2x_2-x_3\end{aligned}$$
and then compute $T(-1,2,4)$ by directly substituting in the equations and then by matrix multiplication.

## Hint

Build the coefficient matrix, then multiply it by $\begin{bmatrix}-1&2&4\end{bmatrix}^T$.

## Solution

The standard matrix is $A=\begin{bmatrix}3&5&-1\\4&-1&1\\3&2&-1\end{bmatrix}$. Directly,
$$T(-1,2,4)=(3(-1)+5(2)-4,\ 4(-1)-2+4,\ 3(-1)+2(2)-4)=(3,-2,-3),$$
and
$$A\begin{bmatrix}-1\\2\\4\end{bmatrix}=\begin{bmatrix}3\\-2\\-3\end{bmatrix},$$
which agrees.
