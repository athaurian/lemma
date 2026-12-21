---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 124
question_label: "4.10 Exercise 18"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q124.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 292 / book p. 278)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 17–18, express the equations in matrix form, and then use parts (g) and (s) of Theorem 4.10.2 to determine whether the operator defined by the equations is one-to-one.

18. (a) $w_1 = 2x_1 - 3x_2$, $w_2 = 5x_1 + x_2$.

(b) $w_1 = x_1 + 2x_2 + 3x_3$, $w_2 = 2x_1 + 5x_2 + 3x_3$, $w_3 = x_1 + 8x_3$.

## Hint

Compute the determinant of the coefficient matrix.

## Solution

**(a)** $\begin{bmatrix} w_1 \\ w_2 \end{bmatrix} = \begin{bmatrix} 2 & -3 \\ 5 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}$ and $\det(A) = 2 + 15 = 17 \neq 0$. By Theorem 4.10.2 the operator is one-to-one (and its range is $\mathbb{R}^2$).

**(b)** $\begin{bmatrix} w_1 \\ w_2 \\ w_3 \end{bmatrix} = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 5 & 3 \\ 1 & 0 & 8 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}$ and $\det(A) = -1 \neq 0$. The operator is one-to-one (and its range is $\mathbb{R}^3$).
