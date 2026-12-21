---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q010"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 10
question_label: "4.9 Exercise 10"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q010.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Verify that $\operatorname{rank}(A) = \operatorname{rank}(A^T)$.

$$A = \begin{bmatrix} 1 & 2 & 4 & 0 \\ -3 & 1 & 5 & 2 \\ -2 & 3 & 9 & 2 \end{bmatrix}$$

## Hint

Row reduce $A$ to find its rank, then note that $A^T$ has the same number of independent rows and columns interchanged.

## Solution

For $A$, replace $R_2$ by $R_2 + 3R_1 = \begin{bmatrix} 0 & 7 & 17 & 2 \end{bmatrix}$ and $R_3$ by $R_3 + 2R_1 = \begin{bmatrix} 0 & 7 & 17 & 2 \end{bmatrix}$. Then $R_3 - R_2$ is the zero row, and
$$\begin{bmatrix} 1 & 2 & 4 & 0 \\ 0 & 7 & 17 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$
has two nonzero rows. Hence $\operatorname{rank}(A) = 2$.

The columns of $A$ are
$$\mathbf{c}_1 = \begin{bmatrix} 1 \\ -3 \\ -2 \end{bmatrix},\quad \mathbf{c}_2 = \begin{bmatrix} 2 \\ 1 \\ 3 \end{bmatrix},\quad \mathbf{c}_3 = \begin{bmatrix} 4 \\ 5 \\ 9 \end{bmatrix},\quad \mathbf{c}_4 = \begin{bmatrix} 0 \\ 2 \\ 2 \end{bmatrix}.$$
The first two are independent, and $\mathbf{c}_3 = -\frac{6}{7}\mathbf{c}_1 + \frac{17}{7}\mathbf{c}_2$ (similarly $\mathbf{c}_4$ is a combination of them), so the column space has dimension 2. Since the column space of $A$ is the row space of $A^T$, $\operatorname{rank}(A^T) = 2 = \operatorname{rank}(A)$.
