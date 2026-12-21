---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 75
question_label: "7.1 Exercise 26"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

26. Prove that a $2 \times 2$ orthogonal matrix $A$ has only one of two possible forms:
$$A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \quad \text{or} \quad A = \begin{bmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{bmatrix}$$
where $0 \le \theta < 2\pi$. [Hint: Start with a general $2 \times 2$ matrix $A$, and use the fact that the column vectors form an orthonormal set in $\mathbb{R}^2$.]

## Hint

Write $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and parametrize its first column as $(\cos\theta, \sin\theta)$. The second column is a unit vector orthogonal to the first, so it is one of two vectors.

## Solution

Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Orthogonality means that the columns $\mathbf{c}_1 = (a, c)$ and $\mathbf{c}_2 = (b, d)$ form an orthonormal set:
$$a^2+c^2 = 1, \qquad b^2+d^2 = 1, \qquad ab+cd = 0.$$
Since $\mathbf{c}_1$ is a unit vector, there is $\theta$ with $a = \cos\theta$ and $c = \sin\theta$, and we may take $0 \le \theta < 2\pi$. A unit vector orthogonal to $(\cos\theta, \sin\theta)$ is either $(-\sin\theta, \cos\theta)$ or $(\sin\theta, -\cos\theta)$.

Using $\mathbf{c}_2 = (-\sin\theta, \cos\theta)$ gives
$$A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix},$$
and using $\mathbf{c}_2 = (\sin\theta, -\cos\theta)$ gives
$$A = \begin{bmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{bmatrix}.$$
These are the only two possibilities.
