---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q138.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 80 / book p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, solve the system by inverting the coefficient matrix and using Theorem 1.6.2.

$$\begin{aligned}3x_1+5x_2=b_1\\x_1+2x_2=b_2\end{aligned}$$

## Hint

Write the system as $A\mathbf{x}=\mathbf{b}$ and compute $\mathbf{x}=A^{-1}\mathbf{b}$.

## Solution

Here $A=\begin{bmatrix}3&5\\1&2\end{bmatrix}$, $\mathbf{x}=\begin{bmatrix}x_1\\x_2\end{bmatrix}$, and $\mathbf{b}=\begin{bmatrix}b_1\\b_2\end{bmatrix}$. Inverting $A$ and multiplying gives
$$\mathbf{x}=x_1=2b_1-5b_2,\ x_2=-b_1+3b_2.$$
