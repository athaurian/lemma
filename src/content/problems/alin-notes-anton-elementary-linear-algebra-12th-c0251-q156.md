---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 156
question_label: "4.8 Exercise T2"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q156.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 289 / book p. 275)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise T1"
    id: alin-notes-anton-elementary-linear-algebra-12th-c0251-q155
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the row space of the matrix $A$ in Exercise T1 that consists of row vectors of $A$.
$$A = \begin{bmatrix} 3 & 9 & -2 & 8 & 6 & 18 & 6 \\ 3 & 9 & -7 & -2 & 6 & -3 & -1 \\ 2 & 6 & 5 & 18 & 4 & 33 & 11 \\ 1 & 3 & -2 & 0 & 2 & 6 & 2 \end{bmatrix}$$

## Hint

Starting from the top, adjoin each row and keep it only if it increases the rank of the rows kept so far.

## Solution

The first row is kept, the second row is kept, and the third row is kept, since each raises the rank of the rows kept so far. The fourth row is removed because
$$\mathbf{r}_4 = 2\mathbf{r}_1 - \mathbf{r}_2 - \mathbf{r}_3.$$
Hence a basis consisting of row vectors of $A$ is
$$\{(3, 9, -2, 8, 6, 18, 6), (3, 9, -7, -2, 6, -3, -1), (2, 6, 5, 18, 4, 33, 11)\}.$$
