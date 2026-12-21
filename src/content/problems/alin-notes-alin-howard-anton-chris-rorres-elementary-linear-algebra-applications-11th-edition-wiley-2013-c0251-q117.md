---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 117
question_label: "4.10 Exercise 11"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q117.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 292 / book p. 278)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_1(x_1, x_2) = (x_1 + x_2,\ x_1 - x_2)$ and $T_2(x_1, x_2) = (3x_1,\ 2x_1 + 4x_2)$.

(a) Find the standard matrices for $T_1$ and $T_2$.

(b) Find the standard matrices for $T_2 \circ T_1$ and $T_1 \circ T_2$.

(c) Use the matrices obtained in part (b) to find formulas for $T_1(T_2(x_1, x_2))$ and $T_2(T_1(x_1, x_2))$.

## Hint

The standard matrix has the images of $\mathbf{e}_1$ and $\mathbf{e}_2$ as columns. For compositions, $[T_2 \circ T_1] = [T_2][T_1]$.

## Solution

**(a)**

$$A_1 = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}, \qquad A_2 = \begin{bmatrix} 3 & 0 \\ 2 & 4 \end{bmatrix}.$$

**(b)**

$$[T_2 \circ T_1] = A_2A_1 = \begin{bmatrix} 3 & 3 \\ 6 & -2 \end{bmatrix}, \qquad [T_1 \circ T_2] = A_1A_2 = \begin{bmatrix} 5 & 4 \\ 1 & -4 \end{bmatrix}.$$

**(c)**

$$T_2(T_1(x_1, x_2)) = (3x_1 + 3x_2,\ 6x_1 - 2x_2), \qquad T_1(T_2(x_1, x_2)) = (5x_1 + 4x_2,\ x_1 - 4x_2).$$
