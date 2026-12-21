---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q064"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 64
question_label: "Chapter 4 Supplementary Exercise 17"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $D_k$, $R_\theta$, and $S_k$ be a dilation of $\mathbb{R}^2$ with factor $k$, a counterclockwise rotation about the origin of $\mathbb{R}^2$ through an angle $\theta$, and a shear of $\mathbb{R}^2$ by a factor $k$, respectively.

a. Do $D_k$ and $R_\theta$ commute?

b. Do $R_\theta$ and $S_k$ commute?

c. Do $D_k$ and $S_k$ commute?

## Hint

Dilation by $k$ is multiplication by the scalar $k$, that is, $D_k = kI$. A scalar multiple of the identity commutes with every operator, while rotation and shear generally do not.

## Solution

The standard matrices are
$$D_k = \begin{bmatrix} k & 0 \\ 0 & k \end{bmatrix} = kI, \qquad R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}, \qquad S_k = \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$$
(taking the shear in the $x$-direction, as in the text).

**a. Yes.** $D_kR_\theta = kR_\theta = R_\theta D_k$, since $D_k$ is a scalar multiple of the identity.

**b. Not in general.** Compute
$$R_\theta S_k = \begin{bmatrix} \cos\theta & k\cos\theta - \sin\theta \\ \sin\theta & k\sin\theta + \cos\theta \end{bmatrix}, \qquad S_kR_\theta = \begin{bmatrix} \cos\theta + k\sin\theta & -\sin\theta + k\cos\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$
These matrices are equal exactly when $k\sin\theta = 0$, that is, when $k = 0$ or $\theta$ is a multiple of $\pi$. For a genuine rotation ($\sin\theta \neq 0$) and a nonzero shear they do not commute.

**c. Yes.** $D_kS_k = kS_k = S_kD_k$, again because $D_k = kI$ commutes with every matrix.
