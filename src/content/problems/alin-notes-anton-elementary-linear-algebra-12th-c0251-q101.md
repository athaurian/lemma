---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 101
question_label: "4.7 Exercise 6"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q101.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 275 / book p. 261)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the bases $B = \{\mathbf{p}_1, \mathbf{p}_2\}$ and $B' = \{\mathbf{q}_1, \mathbf{q}_2\}$ for $P_1$, where
$$\mathbf{p}_1 = 6 + 3x, \quad \mathbf{p}_2 = 10 + 2x, \quad \mathbf{q}_1 = 2, \quad \mathbf{q}_2 = 3 + 2x.$$

a. Find the transition matrix from $B'$ to $B$.

b. Find the transition matrix from $B$ to $B'$.

c. Compute the coordinate vector $[\mathbf{p}]_B$, where $\mathbf{p} = -4 + x$, and use (11) to compute $[\mathbf{p}]_{B'}$.

d. Check your work by computing $[\mathbf{p}]_{B'}$ directly.

## Hint

Identify each polynomial with its coefficient vector in $\mathbb{R}^2$ relative to $1, x$.

## Solution

The coefficient vectors are $\mathbf{p}_1 = (6, 3)$, $\mathbf{p}_2 = (10, 2)$, $\mathbf{q}_1 = (2, 0)$, $\mathbf{q}_2 = (3, 2)$, and $\mathbf{p} = (-4, 1)$. Let $P = \begin{bmatrix} 6 & 10 \\ 3 & 2 \end{bmatrix}$ and $Q = \begin{bmatrix} 2 & 3 \\ 0 & 2 \end{bmatrix}$.

**a.** $P_{B' \to B} = P^{-1}Q = \begin{bmatrix} -\frac{2}{9} & \frac{7}{9} \\ \frac{1}{3} & -\frac{1}{6} \end{bmatrix}$.

**b.** $P_{B \to B'} = Q^{-1}P = \begin{bmatrix} \frac{3}{4} & \frac{7}{2} \\ \frac{3}{2} & 1 \end{bmatrix}$.

**c.** $[\mathbf{p}]_B = P^{-1}(-4, 1) = (1, -1)$, so
$$[\mathbf{p}]_{B'} = P_{B \to B'}[\mathbf{p}]_B = \begin{bmatrix} \frac{3}{4} & \frac{7}{2} \\ \frac{3}{2} & 1 \end{bmatrix}\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} -\frac{11}{4} \\ \frac{1}{2} \end{bmatrix}.$$

**d.** Directly, $Q^{-1}(-4, 1) = \begin{bmatrix} -\frac{11}{4} \\ \frac{1}{2} \end{bmatrix}$, which agrees.
