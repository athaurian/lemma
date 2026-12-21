---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 97
question_label: "4.7 Exercise 2"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q97.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 275 / book p. 261)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Repeat the directions of Exercise 1 with the same vector $\mathbf{w}$ but with
$$\mathbf{u}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad \mathbf{u}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad \mathbf{u}'_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \quad \mathbf{u}'_2 = \begin{bmatrix} -3 \\ 4 \end{bmatrix}.$$

## Hint

Here $B$ is the standard basis, so $[\mathbf{v}]_B = \mathbf{v}$ and one of the transition matrices is immediate.

## Solution

Here $U = I$ and $U' = \begin{bmatrix} 2 & -3 \\ 1 & 4 \end{bmatrix}$.

**a.** $P_{B' \to B} = U^{-1}U' = U' = \begin{bmatrix} 2 & -3 \\ 1 & 4 \end{bmatrix}$.

**b.** $P_{B \to B'} = U'^{-1}U = U'^{-1} = \begin{bmatrix} \frac{4}{11} & \frac{3}{11} \\ -\frac{1}{11} & \frac{2}{11} \end{bmatrix}$.

**c.** $[\mathbf{w}]_B = \mathbf{w} = \begin{bmatrix} 3 \\ -5 \end{bmatrix}$, so
$$[\mathbf{w}]_{B'} = P_{B \to B'}[\mathbf{w}]_B = \begin{bmatrix} \frac{4}{11} & \frac{3}{11} \\ -\frac{1}{11} & \frac{2}{11} \end{bmatrix}\begin{bmatrix} 3 \\ -5 \end{bmatrix} = \begin{bmatrix} -\frac{3}{11} \\ -\frac{13}{11} \end{bmatrix}.$$

**d.** Directly, $U'^{-1}\mathbf{w} = \begin{bmatrix} -\frac{3}{11} \\ -\frac{13}{11} \end{bmatrix}$, which agrees.
