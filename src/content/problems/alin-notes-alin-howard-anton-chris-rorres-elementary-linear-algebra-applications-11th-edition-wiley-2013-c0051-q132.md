---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q132.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 80 / book p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, solve the system by inverting the coefficient matrix and using Theorem 1.6.2.

$$\begin{aligned}x_1+x_2=2\\5x_1+6x_2=9\end{aligned}$$

## Hint

Write the system as $A\mathbf{x}=\mathbf{b}$ and compute $\mathbf{x}=A^{-1}\mathbf{b}$.

## Solution

Here $A=\begin{bmatrix}1&1\\5&6\end{bmatrix}$, $\mathbf{x}=\begin{bmatrix}x_1\\x_2\end{bmatrix}$, and $\mathbf{b}=\begin{bmatrix}2\\9\end{bmatrix}$. Inverting $A$ and multiplying gives
$$\mathbf{x}=x_1=3,\ x_2=-1.$$
