---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 80
question_label: "4.9 Exercise 14"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q80.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 282 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Use matrix multiplication to find the contraction of $(a, b)$ with factor $k = 1/\alpha$, where $\alpha > 1$.

(b) Use matrix multiplication to find the dilation of $(a, b)$ with factor $k = \alpha$, where $\alpha > 1$.

## Hint

Both operators are multiplication by $kI_2$ with the stated $k$.

## Solution

**(a)** $\begin{bmatrix} \tfrac{1}{\alpha} & 0 \\ 0 & \tfrac{1}{\alpha} \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} \tfrac{a}{\alpha} \\ \tfrac{b}{\alpha} \end{bmatrix}$

**(b)** $\begin{bmatrix} \alpha & 0 \\ 0 & \alpha \end{bmatrix}\begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} \alpha a \\ \alpha b \end{bmatrix}$
