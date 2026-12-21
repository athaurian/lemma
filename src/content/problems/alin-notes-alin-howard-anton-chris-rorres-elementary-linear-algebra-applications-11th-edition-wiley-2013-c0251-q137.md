---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 137
question_label: "4.10 Exercise 31"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q137.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 31–32, use matrix inversion to confirm the stated result in $\mathbb{R}^2$.

31. (a) The inverse transformation for a reflection about $y = x$ is a reflection about $y = x$.

(b) The inverse transformation for a compression along an axis is an expansion along that axis.

## Hint

The standard matrix of a reflection about $y = x$ is $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, and that of a compression along the $x$-axis with factor $k$ is $\begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}$ with $0 < k < 1$. Invert them.

## Solution

**(a)** $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ satisfies $A^2 = I_2$, so $A^{-1} = A$: the inverse is again the reflection about $y = x$.

**(b)** For compression along the $x$-axis with factor $0 < k < 1$, $A = \begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}$ and

$$A^{-1} = \begin{bmatrix} \tfrac{1}{k} & 0 \\ 0 & 1 \end{bmatrix},$$

which is an expansion along the $x$-axis with factor $\tfrac{1}{k} > 1$. The same computation with the roles of the coordinates exchanged handles the $y$-axis.
