---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 41
question_label: "4.8 Exercise 10"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q41.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Verify that $\operatorname{rank}(A) = \operatorname{rank}(A^T)$.

$$A = \begin{bmatrix} 1 & 2 & 4 & 0 \\ -3 & 1 & 5 & 2 \\ -2 & 3 & 9 & 2 \end{bmatrix}$$

## Hint

Reduce both $A$ and $A^T$ to row echelon form and count nonzero rows.

## Solution

Reducing $A$:

$$\begin{bmatrix} 1 & 2 & 4 & 0 \\ -3 & 1 & 5 & 2 \\ -2 & 3 & 9 & 2 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 2 & 4 & 0 \\ 0 & 7 & 17 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

so $\operatorname{rank}(A) = 2$ (the third row is the sum of the first two).

Reducing $A^T$:

$$A^T = \begin{bmatrix} 1 & -3 & -2 \\ 2 & 1 & 3 \\ 4 & 5 & 9 \\ 0 & 2 & 2 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & -3 & -2 \\ 0 & 7 & 7 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

so $\operatorname{rank}(A^T) = 2$ as well. Hence $\operatorname{rank}(A) = \operatorname{rank}(A^T) = 2$.
