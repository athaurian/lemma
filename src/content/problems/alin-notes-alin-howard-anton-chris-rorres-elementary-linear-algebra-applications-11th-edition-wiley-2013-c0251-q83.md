---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 83
question_label: "4.9 Exercise 17"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q83.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 282 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Use matrix multiplication to find the compression of $(-1, 2)$ in the $x$-direction with factor $k = \tfrac{1}{2}$.

(b) Use matrix multiplication to find the compression of $(-1, 2)$ in the $y$-direction with factor $k = \tfrac{1}{2}$.

## Hint

Compression in the $x$-direction multiplies the $x$-coordinate by $k$ and leaves $y$ fixed, $\begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}$. In the $y$-direction use $\begin{bmatrix} 1 & 0 \\ 0 & k \end{bmatrix}$.

## Solution

**(a)** $\begin{bmatrix} \tfrac{1}{2} & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} -1 \\ 2 \end{bmatrix} = \begin{bmatrix} -\tfrac{1}{2} \\ 2 \end{bmatrix}$

**(b)** $\begin{bmatrix} 1 & 0 \\ 0 & \tfrac{1}{2} \end{bmatrix}\begin{bmatrix} -1 \\ 2 \end{bmatrix} = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$
