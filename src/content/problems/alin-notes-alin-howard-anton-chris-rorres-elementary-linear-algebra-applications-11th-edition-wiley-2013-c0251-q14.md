---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 14
question_label: "4.7 Exercise 14"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 14–15, find a basis for the subspace of $\mathbb{R}^4$ that is spanned by the given vectors.

14. $(1, 1, -4, -3)$, $(2, 0, 2, -2)$, $(2, -1, 3, 2)$

## Hint

Form a matrix whose rows are the vectors and reduce it. The nonzero rows of the echelon form span the same subspace, and the original vectors corresponding to independent rows form a basis.

## Solution

Place the vectors as the rows of a matrix and reduce:

$$\begin{bmatrix} 1 & 1 & -4 & -3 \\ 2 & 0 & 2 & -2 \\ 2 & -1 & 3 & 2 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 1 & -4 & -3 \\ 0 & -2 & 10 & 4 \\ 0 & 0 & 8 & -4 \end{bmatrix}$$

The echelon form has three nonzero rows, so the three given vectors are linearly independent and form a basis of the subspace:

$$\{(1, 1, -4, -3),\ (2, 0, 2, -2),\ (2, -1, 3, 2)\}.$$
