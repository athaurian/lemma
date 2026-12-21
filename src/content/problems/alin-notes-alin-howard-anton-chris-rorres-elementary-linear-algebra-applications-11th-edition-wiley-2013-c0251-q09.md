---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 9
question_label: "4.7 Exercise 9"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–10, find bases for the null space and row space of $A$.

(a) $A = \begin{bmatrix} 1 & -1 & 3 \\ 5 & -4 & -4 \\ 7 & -6 & 2 \end{bmatrix}$

(b) $A = \begin{bmatrix} 2 & 0 & -1 \\ 4 & 0 & -2 \\ 0 & 0 & 0 \end{bmatrix}$

## Hint

Reduce $A$ to reduced row echelon form. The nonzero rows give a row-space basis, and solving $A\mathbf{x} = \mathbf{0}$ with the free variables as parameters gives a null-space basis.

## Solution

**(a)** The reduced row echelon form is $\begin{bmatrix} 1 & 0 & -16 \\ 0 & 1 & -19 \\ 0 & 0 & 0 \end{bmatrix}$.

Row space basis: $\{(1, 0, -16),\ (0, 1, -19)\}$.

Null space: $x_1 = 16x_3$, $x_2 = 19x_3$ with $x_3$ free, so a basis is $\{(16, 19, 1)\}$.

**(b)** The reduced row echelon form is $\begin{bmatrix} 1 & 0 & -1/2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$.

Row space basis: $\{(2, 0, -1)\}$ (equivalently $\{(1, 0, -1/2)\}$).

Null space: $x_1 = \tfrac{1}{2}x_3$ with $x_2, x_3$ free, so a basis is $\{(0, 1, 0),\ (1, 0, 2)\}$.
