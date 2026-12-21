---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 138
question_label: "4.10 Exercise 32"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q138.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 31–32, use matrix inversion to confirm the stated result in $\mathbb{R}^2$.

32. (a) The inverse transformation for a reflection about a coordinate axis is a reflection about that axis.

(b) The inverse transformation for a shear along a coordinate axis is a shear along that axis.

## Hint

Reflection matrices square to the identity, and a shear matrix $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ has inverse $\begin{bmatrix} 1 & -k \\ 0 & 1 \end{bmatrix}$.

## Solution

**(a)** For the reflection about the $x$-axis, $A = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ satisfies $A^2 = I_2$, so $A^{-1} = A$. The same holds for the reflection about the $y$-axis, $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$.

**(b)** For a shear in the $x$-direction, $A = \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ and

$$A^{-1} = \begin{bmatrix} 1 & -k \\ 0 & 1 \end{bmatrix},$$

which is again a shear in the $x$-direction (with factor $-k$). For a shear in the $y$-direction, $\begin{bmatrix} 1 & 0 \\ k & 1 \end{bmatrix}^{-1} = \begin{bmatrix} 1 & 0 \\ -k & 1 \end{bmatrix}$, again a shear in the $y$-direction.
