---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 96
question_label: "4.7 Exercise 1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q96.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 275 / book p. 261)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the bases $B = \{\mathbf{u}_1, \mathbf{u}_2\}$ and $B' = \{\mathbf{u}'_1, \mathbf{u}'_2\}$ for $\mathbb{R}^2$, where
$$\mathbf{u}_1 = \begin{bmatrix} 2 \\ 2 \end{bmatrix}, \quad \mathbf{u}_2 = \begin{bmatrix} 4 \\ -1 \end{bmatrix}, \quad \mathbf{u}'_1 = \begin{bmatrix} 1 \\ 3 \end{bmatrix}, \quad \mathbf{u}'_2 = \begin{bmatrix} -1 \\ -1 \end{bmatrix}.$$

a. Find the transition matrix from $B'$ to $B$.

b. Find the transition matrix from $B$ to $B'$.

c. Compute the coordinate vector $[\mathbf{w}]_B$, where $\mathbf{w} = \begin{bmatrix} 3 \\ -5 \end{bmatrix}$, and use (11) to compute $[\mathbf{w}]_{B'}$.

d. Check your work by computing $[\mathbf{w}]_{B'}$ directly.

## Hint

Write $U = [\mathbf{u}_1 \mid \mathbf{u}_2]$ and $U' = [\mathbf{u}'_1 \mid \mathbf{u}'_2]$. Then $P_{B' \to B} = U^{-1}U'$ and $P_{B \to B'} = U'^{-1}U$.

## Solution

$$U = \begin{bmatrix} 2 & 4 \\ 2 & -1 \end{bmatrix}, \qquad U' = \begin{bmatrix} 1 & -1 \\ 3 & -1 \end{bmatrix}.$$

**a.** $P_{B' \to B} = U^{-1}U' = \begin{bmatrix} \frac{13}{10} & -\frac{1}{2} \\ -\frac{2}{5} & 0 \end{bmatrix}$.

**b.** $P_{B \to B'} = U'^{-1}U = \begin{bmatrix} 0 & -\frac{5}{2} \\ -2 & -\frac{13}{2} \end{bmatrix}$.

**c.** $[\mathbf{w}]_B = U^{-1}\mathbf{w} = \begin{bmatrix} -\frac{17}{10} \\ \frac{8}{5} \end{bmatrix}$, so by (11)
$$[\mathbf{w}]_{B'} = P_{B \to B'}[\mathbf{w}]_B = \begin{bmatrix} 0 & -\frac{5}{2} \\ -2 & -\frac{13}{2} \end{bmatrix}\begin{bmatrix} -\frac{17}{10} \\ \frac{8}{5} \end{bmatrix} = \begin{bmatrix} -4 \\ -7 \end{bmatrix}.$$

**d.** Directly, $U'^{-1}\mathbf{w} = \begin{bmatrix} -4 \\ -7 \end{bmatrix}$, which agrees. Indeed $-4\mathbf{u}'_1 - 7\mathbf{u}'_2 = (-4 + 7, -12 + 7) = (3, -5) = \mathbf{w}$.
