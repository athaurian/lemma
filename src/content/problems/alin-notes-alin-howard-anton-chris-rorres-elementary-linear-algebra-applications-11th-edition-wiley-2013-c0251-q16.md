---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 16
question_label: "4.7 Exercise 16"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 16–17, find a subset of the given vectors that forms a basis for the space spanned by those vectors, and then express each vector that is not in the basis as a linear combination of the basis vectors.

16. $\mathbf{v}_1 = (1, 0, 1, 1)$, $\mathbf{v}_2 = (-3, 3, 7, 1)$, $\mathbf{v}_3 = (-1, 3, 9, 3)$, $\mathbf{v}_4 = (-5, 3, 5, -1)$

## Hint

Use the vectors as columns of a matrix and reduce it. Pivot columns identify a basis, and the remaining columns of the reduced matrix give the coefficients of the dependent vectors.

## Solution

With the vectors as columns,

$$\begin{bmatrix} 1 & -3 & -1 & -5 \\ 0 & 3 & 3 & 3 \\ 1 & 7 & 9 & 5 \\ 1 & 1 & 3 & -1 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 0 & 2 & -2 \\ 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

The pivot columns are the first two, so $\{\mathbf{v}_1, \mathbf{v}_2\}$ is a basis. The remaining columns give

$$\mathbf{v}_3 = 2\mathbf{v}_1 + \mathbf{v}_2, \qquad \mathbf{v}_4 = -2\mathbf{v}_1 + \mathbf{v}_2.$$
