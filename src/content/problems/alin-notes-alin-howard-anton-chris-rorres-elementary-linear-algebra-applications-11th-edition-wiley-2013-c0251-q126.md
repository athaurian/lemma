---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 126
question_label: "4.10 Exercise 20"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q126.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 292 / book p. 278)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–20, determine whether the matrix operator $T: \mathbb{R}^3 \to \mathbb{R}^3$ defined by the equations is one-to-one. If so, find the standard matrix for the inverse operator, and find $T^{-1}(w_1, w_2, w_3)$.

20. (a) $w_1 = x_1 - 2x_2 + 2x_3$, $w_2 = 2x_1 + x_2 + x_3$, $w_3 = x_1 + x_2$.

(b) $w_1 = x_1 - 3x_2 + 4x_3$, $w_2 = -x_1 + x_2 + x_3$, $w_3 = -2x_2 + 5x_3$.

## Hint

Invert the coefficient matrix when its determinant is nonzero.

## Solution

**(a)** $A = \begin{bmatrix} 1 & -2 & 2 \\ 2 & 1 & 1 \\ 1 & 1 & 0 \end{bmatrix}$ has $\det(A) = -1 \neq 0$, so $T$ is one-to-one and

$$A^{-1} = \begin{bmatrix} 1 & -2 & 4 \\ -1 & 2 & -3 \\ -1 & 3 & -5 \end{bmatrix}.$$

Hence $T^{-1}(w_1, w_2, w_3) = (w_1 - 2w_2 + 4w_3,\ -w_1 + 2w_2 - 3w_3,\ -w_1 + 3w_2 - 5w_3)$.

**(b)** $A = \begin{bmatrix} 1 & -3 & 4 \\ -1 & 1 & 1 \\ 0 & -2 & 5 \end{bmatrix}$ has $\det(A) = 0$, so $T$ is not one-to-one.
