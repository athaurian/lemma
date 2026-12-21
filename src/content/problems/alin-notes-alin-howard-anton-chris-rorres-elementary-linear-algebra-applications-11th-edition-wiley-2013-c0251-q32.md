---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 32
question_label: "4.8 Exercise 1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q32.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 270 / book p. 256)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, find the rank and nullity of the matrix $A$ by reducing it to row echelon form.

(a) $A = \begin{bmatrix} 1 & 2 & -1 & 1 \\ 2 & 4 & -2 & 2 \\ 3 & 6 & -3 & 3 \\ 4 & 8 & -4 & 4 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & -2 & 2 & 3 & -1 \\ -3 & 6 & -1 & 1 & -7 \\ 2 & -4 & 5 & 8 & -4 \end{bmatrix}$

## Hint

Count the nonzero rows in a row echelon form for the rank, then use nullity $= n - \operatorname{rank}$.

## Solution

**(a)** Each row below the first is a multiple of the first row ($2, 3, 4$ times it), so reduction gives one nonzero row:

$$\begin{bmatrix} 1 & 2 & -1 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

Hence $\operatorname{rank}(A) = 1$ and $\operatorname{nullity}(A) = 4 - 1 = 3$.

**(b)** Reduction gives

$$\begin{bmatrix} 1 & -2 & 0 & -1 & 3 \\ 0 & 0 & 1 & 2 & -2 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

Hence $\operatorname{rank}(A) = 2$ and $\operatorname{nullity}(A) = 5 - 2 = 3$.
