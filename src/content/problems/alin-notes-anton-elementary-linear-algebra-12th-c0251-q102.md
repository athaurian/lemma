---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 102
question_label: "4.7 Exercise 7"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q102.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 275 / book p. 261)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $B_1 = \{\mathbf{u}_1, \mathbf{u}_2\}$ and $B_2 = \{\mathbf{v}_1, \mathbf{v}_2\}$ be the bases for $\mathbb{R}^2$ in which $\mathbf{u}_1 = (1, 2)$, $\mathbf{u}_2 = (2, 3)$, $\mathbf{v}_1 = (1, 3)$, and $\mathbf{v}_2 = (1, 4)$.

a. Use Formula (14) to find the transition matrix $P_{B_2 \to B_1}$.

b. Use Formula (14) to find the transition matrix $P_{B_1 \to B_2}$.

c. Confirm that the matrices $P_{B_2 \to B_1}$ and $P_{B_1 \to B_2}$ are inverses of one another.

d. Let $\mathbf{w} = (0, 1)$. Find $[\mathbf{w}]_{B_1}$ and then use the matrix $P_{B_1 \to B_2}$ to compute $[\mathbf{w}]_{B_2}$ from $[\mathbf{w}]_{B_1}$.

e. Let $\mathbf{w} = (2, 5)$. Find $[\mathbf{w}]_{B_2}$ and then use the matrix $P_{B_2 \to B_1}$ to compute $[\mathbf{w}]_{B_1}$ from $[\mathbf{w}]_{B_2}$.

## Hint

Formula (14) says: row-reduce $[\text{new basis} \mid \text{old basis}]$ to $[I \mid \text{transition matrix from old to new}]$.

## Solution

Let $U_1 = \begin{bmatrix} 1 & 2 \\ 2 & 3 \end{bmatrix}$ and $U_2 = \begin{bmatrix} 1 & 1 \\ 3 & 4 \end{bmatrix}$.

**a.** $P_{B_2 \to B_1} = U_1^{-1}U_2 = \begin{bmatrix} 3 & 5 \\ -1 & -2 \end{bmatrix}$.

**b.** $P_{B_1 \to B_2} = U_2^{-1}U_1 = \begin{bmatrix} 2 & 5 \\ -1 & -3 \end{bmatrix}$.

**c.** $\begin{bmatrix} 3 & 5 \\ -1 & -2 \end{bmatrix}\begin{bmatrix} 2 & 5 \\ -1 & -3 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, so the matrices are inverses.

**d.** $[\mathbf{w}]_{B_1} = U_1^{-1}(0, 1) = (2, -1)$, and
$$[\mathbf{w}]_{B_2} = P_{B_1 \to B_2}(2, -1) = (-1, 1).$$
Direct check: $U_2^{-1}(0, 1) = (-1, 1)$.

**e.** $[\mathbf{w}]_{B_2} = U_2^{-1}(2, 5) = (3, -1)$, and
$$[\mathbf{w}]_{B_1} = P_{B_2 \to B_1}(3, -1) = (4, -1).$$
Direct check: $U_1^{-1}(2, 5) = (4, -1)$.
