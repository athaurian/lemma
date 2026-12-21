---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 10
question_label: "4.7 Exercise 10"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–10, find bases for the null space and row space of $A$.

(a) $A = \begin{bmatrix} 1 & 4 & 5 & 2 \\ 2 & 1 & 3 & 0 \\ -1 & 3 & 2 & 2 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 4 & 5 & 6 & 9 \\ 3 & -2 & 1 & 4 & -1 \\ -1 & 0 & -1 & -2 & -1 \\ 2 & 3 & 5 & 7 & 8 \end{bmatrix}$

## Hint

Reduce to reduced row echelon form: nonzero rows span the row space, and the equations for the pivot variables in terms of the free variables give the null space.

## Solution

**(a)** The reduced row echelon form is $\begin{bmatrix} 1 & 0 & 1 & -2/7 \\ 0 & 1 & 1 & 4/7 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.

Row space basis: $\{(1, 0, 1, -2/7),\ (0, 1, 1, 4/7)\}$.

Null space: $x_1 = -x_3 + \tfrac{2}{7}x_4$, $x_2 = -x_3 - \tfrac{4}{7}x_4$ with $x_3, x_4$ free, so a basis is $\{(-1, -1, 1, 0),\ (2, -4, 0, 7)\}$.

**(b)** The reduced row echelon form is $\begin{bmatrix} 1 & 0 & 1 & 2 & 1 \\ 0 & 1 & 1 & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$.

Row space basis: $\{(1, 0, 1, 2, 1),\ (0, 1, 1, 1, 2)\}$.

Null space: a basis is $\{(-1, -1, 1, 0, 0),\ (-2, -1, 0, 1, 0),\ (-1, -2, 0, 0, 1)\}$.
