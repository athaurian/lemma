---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 71
question_label: "4.9 Exercise 5"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q71.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 282 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use matrix multiplication to find the orthogonal projection of $(2, -5)$ onto the

(a) $x$-axis. (b) $y$-axis.

## Hint

The standard matrices for the orthogonal projections onto the $x$-axis and $y$-axis in $\mathbb{R}^2$ are $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$.

## Solution

**(a)** $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} 2 \\ -5 \end{bmatrix} = \begin{bmatrix} 2 \\ 0 \end{bmatrix}$

**(b)** $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 2 \\ -5 \end{bmatrix} = \begin{bmatrix} 0 \\ -5 \end{bmatrix}$
