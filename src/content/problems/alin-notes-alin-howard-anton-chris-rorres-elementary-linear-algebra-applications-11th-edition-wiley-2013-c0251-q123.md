---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 123
question_label: "4.10 Exercise 17"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q123.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 292 / book p. 278)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 17–18, express the equations in matrix form, and then use parts (g) and (s) of Theorem 4.10.2 to determine whether the operator defined by the equations is one-to-one.

17. (a) $w_1 = 8x_1 + 4x_2$, $w_2 = 2x_1 + x_2$.

(b) $w_1 = -x_1 + 3x_2 + 2x_3$, $w_2 = 2x_1 + 4x_3$, $w_3 = x_1 + 3x_2 + 6x_3$.

## Hint

The operator is multiplication by the coefficient matrix $A$. By Theorem 4.10.2 it is one-to-one exactly when $\det(A) \neq 0$, equivalently when the range of $T_A$ is the whole space.

## Solution

**(a)** $\begin{bmatrix} w_1 \\ w_2 \end{bmatrix} = \begin{bmatrix} 8 & 4 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}$. Since $\det(A) = 8 - 8 = 0$, part (g) fails: the operator is not one-to-one (its range is a line, not $\mathbb{R}^2$).

**(b)** $\begin{bmatrix} w_1 \\ w_2 \\ w_3 \end{bmatrix} = \begin{bmatrix} -1 & 3 & 2 \\ 2 & 0 & 4 \\ 1 & 3 & 6 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}$. Since $\det(A) = 0$, the operator is not one-to-one (its range is not all of $\mathbb{R}^3$).
