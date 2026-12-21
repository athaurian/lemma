---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 106
question_label: "4.7 Exercise 11"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q106.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S = \{\mathbf{e}_1, \mathbf{e}_2\}$ be the standard basis for $\mathbb{R}^2$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2\}$ be the basis that results when the vectors in $S$ are reflected about the line that makes an angle $\theta$ with the positive $x$-axis.

a. Find the transition matrix $P_{B \to S}$.

b. Let $P = P_{B \to S}$ and show that $P^T = P_{S \to B}$.

## Hint

The reflection of $(1, 0)$ about the line at angle $\theta$ is $(\cos 2\theta, \sin 2\theta)$.

## Solution

**a.** The reflection about the line at angle $\theta$ has matrix $\begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}$. Since $\mathbf{v}_1$ and $\mathbf{v}_2$ are the reflections of $\mathbf{e}_1$ and $\mathbf{e}_2$, they are the columns of this matrix, so
$$P_{B \to S} = \begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}.$$

**b.** The matrix $P$ is symmetric, so $P^T = P$. A reflection matrix satisfies $P^2 = I$:
$$\begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}^2 = \begin{bmatrix} \cos^2 + \sin^2 & \cos\sin - \sin\cos \\ \sin\cos - \cos\sin & \sin^2 + \cos^2 \end{bmatrix} = I.$$
Hence $P^{-1} = P = P^T$, and since $P_{S \to B} = P^{-1}$, we get $P^T = P_{S \to B}$.
