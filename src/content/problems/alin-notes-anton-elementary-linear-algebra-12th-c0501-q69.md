---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 35
question_label: "TF"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) The image of the unit square under a one-to-one matrix operator is a square.

(b) A $2 \times 2$ invertible matrix operator has the geometric effect of a succession of shears, compressions, expansions, and reflections.

(c) The image of a line under an invertible matrix operator is a line.

(d) Every reflection operator on $R^2$ is its own inverse.

(e) The matrix $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ represents reflection about a line.

(f) The matrix $\begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}$ represents a shear.

(g) The matrix $\begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$ represents an expansion.

## Hint

Check each claim against Theorem 8.6.3 and the standard matrices in Tables 1-5, or find a counterexample.

## Solution

(a) False. A shear such as $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ is one-to-one but maps the unit square to the parallelogram with vertices $(0,0), (1,0), (2,1), (1,1)$, which is not a square.

(b) True. This is Theorem 8.6.3.

(c) True. This is Theorem 8.6.1(a).

(d) True. A reflection about a line has an orthogonal symmetric matrix $R$ with $R^2 = I$, so $R^{-1} = R$.

(e) False. The columns of $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ have length $\sqrt{2}$, not 1, so the matrix is not orthogonal and cannot be a reflection. It is $\sqrt{2}$ times a reflection.

(f) False. The matrix has eigenvalues $1 \pm 2i$, so it is a rotation combined with a scaling, not a shear (a shear has the repeated eigenvalue 1 and trace 2).

(g) True. It is an expansion by a factor 3 in the $y$-direction.
