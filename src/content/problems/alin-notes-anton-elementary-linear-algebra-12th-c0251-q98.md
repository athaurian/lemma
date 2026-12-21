---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 98
question_label: "4.7 Exercise 3"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q98.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 275 / book p. 261)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the bases $B = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ and $B' = \{\mathbf{u}'_1, \mathbf{u}'_2, \mathbf{u}'_3\}$ for $\mathbb{R}^3$, where
$$\mathbf{u}_1 = \begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix}, \quad \mathbf{u}_2 = \begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}, \quad \mathbf{u}_3 = \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix},$$
$$\mathbf{u}'_1 = \begin{bmatrix} 3 \\ 1 \\ -5 \end{bmatrix}, \quad \mathbf{u}'_2 = \begin{bmatrix} 1 \\ 1 \\ -3 \end{bmatrix}, \quad \mathbf{u}'_3 = \begin{bmatrix} -1 \\ 0 \\ 2 \end{bmatrix}.$$

a. Find the transition matrix from $B$ to $B'$.

b. Compute the coordinate vector $[\mathbf{w}]_B$, where $\mathbf{w} = \begin{bmatrix} -5 \\ 8 \\ -5 \end{bmatrix}$, and use (11) to compute $[\mathbf{w}]_{B'}$.

c. Check your work by computing $[\mathbf{w}]_{B'}$ directly.

## Hint

$P_{B \to B'} = U'^{-1}U$, where $U$ and $U'$ have the basis vectors as columns.

## Solution

$$U = \begin{bmatrix} 2 & 2 & 1 \\ 1 & -1 & 2 \\ 1 & 1 & 1 \end{bmatrix}, \qquad U' = \begin{bmatrix} 3 & 1 & -1 \\ 1 & 1 & 0 \\ -5 & -3 & 2 \end{bmatrix}.$$

**a.** $P_{B \to B'} = U'^{-1}U = \begin{bmatrix} 3 & 2 & \frac{5}{2} \\ -2 & -3 & -\frac{1}{2} \\ 5 & 1 & 6 \end{bmatrix}$.

**b.** $[\mathbf{w}]_B = U^{-1}\mathbf{w} = \begin{bmatrix} 9 \\ -9 \\ -5 \end{bmatrix}$, so
$$[\mathbf{w}]_{B'} = P_{B \to B'}[\mathbf{w}]_B = \begin{bmatrix} -\frac{7}{2} \\ \frac{23}{2} \\ 6 \end{bmatrix}.$$

**c.** Directly, $U'^{-1}\mathbf{w} = \begin{bmatrix} -\frac{7}{2} \\ \frac{23}{2} \\ 6 \end{bmatrix}$, which agrees.
