---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 100
question_label: "4.7 Exercise 5"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q100.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 275 / book p. 261)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $V$ be the space spanned by $\mathbf{f}_1 = \sin x$ and $\mathbf{f}_2 = \cos x$.

a. Show that $\mathbf{g}_1 = 2\sin x + \cos x$ and $\mathbf{g}_2 = 3\cos x$ form a basis for $V$.

b. Find the transition matrix from $B' = \{\mathbf{g}_1, \mathbf{g}_2\}$ to $B = \{\mathbf{f}_1, \mathbf{f}_2\}$.

c. Find the transition matrix from $B$ to $B'$.

d. Compute the coordinate vector $[\mathbf{h}]_B$, where $\mathbf{h} = 2\sin x - 5\cos x$, and use (11) to obtain $[\mathbf{h}]_{B'}$.

e. Check your work by computing $[\mathbf{h}]_{B'}$ directly.

## Hint

Work with coordinate vectors relative to $B = \{\sin x, \cos x\}$, so $\mathbf{g}_1 \leftrightarrow (2, 1)$ and $\mathbf{g}_2 \leftrightarrow (0, 3)$.

## Solution

Relative to $B$, we have $\mathbf{g}_1 = (2, 1)$ and $\mathbf{g}_2 = (0, 3)$.

**a.** $\dim V = 2$ and $\det\begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix} = 6 \neq 0$, so $\mathbf{g}_1, \mathbf{g}_2$ are linearly independent. Two independent vectors in the two-dimensional space $V$ form a basis.

**b.** $P_{B' \to B} = \begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix}$ (the columns are the coordinate vectors of the old basis $B'$ relative to the new basis $B$).

**c.** $P_{B \to B'} = P_{B' \to B}^{-1} = \begin{bmatrix} \frac{1}{2} & 0 \\ -\frac{1}{6} & \frac{1}{3} \end{bmatrix}$.

**d.** $[\mathbf{h}]_B = (2, -5)$, so by (11)
$$[\mathbf{h}]_{B'} = P_{B \to B'}[\mathbf{h}]_B = \begin{bmatrix} \frac{1}{2} & 0 \\ -\frac{1}{6} & \frac{1}{3} \end{bmatrix}\begin{bmatrix} 2 \\ -5 \end{bmatrix} = \begin{bmatrix} 1 \\ -2 \end{bmatrix}.$$

**e.** Directly, $\mathbf{h} = \mathbf{g}_1 - 2\mathbf{g}_2 = (2\sin x + \cos x) - 6\cos x = 2\sin x - 5\cos x$, which agrees.
