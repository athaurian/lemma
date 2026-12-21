---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 125
question_label: "4.10 Exercise 19"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q125.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 292 / book p. 278)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–20, determine whether the matrix operator $T: \mathbb{R}^2 \to \mathbb{R}^2$ defined by the equations is one-to-one. If so, find the standard matrix for the inverse operator, and find $T^{-1}(w_1, w_2)$.

19. (a) $w_1 = x_1 + 2x_2$, $w_2 = -x_1 + x_2$. (b) $w_1 = 4x_1 - 6x_2$, $w_2 = -2x_1 + 3x_2$.

## Hint

The operator is one-to-one exactly when the coefficient matrix is invertible. Then $T^{-1}$ has standard matrix $A^{-1}$.

## Solution

**(a)** $A = \begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}$ has $\det(A) = 3 \neq 0$, so $T$ is one-to-one. The inverse matrix is

$$A^{-1} = \frac{1}{3}\begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix},$$

so $T^{-1}(w_1, w_2) = \left(\frac{w_1 - 2w_2}{3},\ \frac{w_1 + w_2}{3}\right)$.

**(b)** $A = \begin{bmatrix} 4 & -6 \\ -2 & 3 \end{bmatrix}$ has $\det(A) = 12 - 12 = 0$, so $T$ is not one-to-one.
