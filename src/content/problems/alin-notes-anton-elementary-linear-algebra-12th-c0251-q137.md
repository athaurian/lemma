---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 137
question_label: "4.8 Exercise 18"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q137.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 10(a)"
    id: alin-notes-anton-elementary-linear-algebra-12th-c0251-q129
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 18–19, find a basis for the row space of $A$ that consists entirely of row vectors of $A$.

The matrix in Exercise 10(a), $A = \begin{bmatrix} 1 & 4 & 5 & 2 \\ 2 & 1 & 3 & 0 \\ -1 & 3 & 2 & 2 \end{bmatrix}$.

## Hint

Reduce $A$ and note which rows of $A$ correspond to the pivot rows: the first $r$ rows of $A$ are a basis when the pivots occur in the first $r$ columns of the reduced form.

## Solution

The reduced row echelon form has pivots in columns $1$ and $2$, so the first two rows of $A$ are linearly independent, and the third row is a combination of them:
$$\mathbf{r}_3 = (-1, 3, 2, 2) = \mathbf{r}_1 - \mathbf{r}_2 = (1, 4, 5, 2) - (2, 1, 3, 0).$$
Hence a basis of the row space consisting of rows of $A$ is
$$\{(1, 4, 5, 2), (2, 1, 3, 0)\}.$$
