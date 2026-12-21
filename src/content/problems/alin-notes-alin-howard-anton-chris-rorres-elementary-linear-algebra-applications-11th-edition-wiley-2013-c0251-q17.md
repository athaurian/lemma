---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 17
question_label: "4.7 Exercise 17"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 16–17, find a subset of the given vectors that forms a basis for the space spanned by those vectors, and then express each vector that is not in the basis as a linear combination of the basis vectors.

17. $\mathbf{v}_1 = (1, -1, 5, 2)$, $\mathbf{v}_2 = (-2, 3, 1, 0)$, $\mathbf{v}_3 = (4, -5, 9, 4)$, $\mathbf{v}_4 = (0, 4, 2, -3)$, $\mathbf{v}_5 = (-7, 18, 2, -8)$

## Hint

Reduce the matrix whose columns are the vectors. Pivot columns give the basis, and each non-pivot column expresses its vector through the pivot ones.

## Solution

With the vectors as columns, reduction gives

$$\begin{bmatrix} 1 & 0 & 2 & 0 & -1 \\ 0 & 1 & -1 & 0 & 3 \\ 0 & 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$

The pivot columns are 1, 2, and 4, so $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_4\}$ is a basis. The remaining columns give

$$\mathbf{v}_3 = 2\mathbf{v}_1 - \mathbf{v}_2, \qquad \mathbf{v}_5 = -\mathbf{v}_1 + 3\mathbf{v}_2 + 2\mathbf{v}_4.$$
