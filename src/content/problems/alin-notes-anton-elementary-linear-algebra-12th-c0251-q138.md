---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 138
question_label: "4.8 Exercise 19"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q138.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 10(b)"
    id: alin-notes-anton-elementary-linear-algebra-12th-c0251-q129
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 18–19, find a basis for the row space of $A$ that consists entirely of row vectors of $A$.

The matrix in Exercise 10(b), $A = \begin{bmatrix} 1 & 4 & 5 & 6 & 9 \\ 3 & -2 & 1 & 4 & -1 \\ -1 & 0 & -1 & -2 & -1 \\ 2 & 3 & 5 & 7 & 8 \end{bmatrix}$.

## Hint

The pivots of the reduced row echelon form occur in the first two columns, so check whether the last two rows are combinations of the first two.

## Solution

The first two rows are linearly independent. Solving for the others in terms of them gives
$$\mathbf{r}_3 = -\tfrac{1}{7}\mathbf{r}_1 - \tfrac{2}{7}\mathbf{r}_2, \qquad \mathbf{r}_4 = \tfrac{13}{14}\mathbf{r}_1 + \tfrac{5}{14}\mathbf{r}_2.$$
Hence a basis of the row space consisting of rows of $A$ is
$$\{(1, 4, 5, 6, 9), (3, -2, 1, 4, -1)\}.$$
