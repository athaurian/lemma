---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 85
question_label: "4.9 Exercise 19"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q85.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 282 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Use matrix multiplication to find the compression of $(a, b)$ in the $x$-direction with factor $k = 1/\alpha$, where $\alpha > 1$.

(b) Use matrix multiplication to find the expansion of $(a, b)$ in the $y$-direction with factor $k = \alpha$, where $\alpha > 1$.

## Hint

Use $\begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}$ for the $x$-direction and $\begin{bmatrix} 1 & 0 \\ 0 & k \end{bmatrix}$ for the $y$-direction.

## Solution

**(a)** $\begin{bmatrix} \tfrac{1}{\alpha} & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} \tfrac{a}{\alpha} \\ b \end{bmatrix}$

**(b)** $\begin{bmatrix} 1 & 0 \\ 0 & \alpha \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} a \\ \alpha b \end{bmatrix}$
