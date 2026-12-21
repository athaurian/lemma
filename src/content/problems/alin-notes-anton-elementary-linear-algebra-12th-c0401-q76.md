---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 76
question_label: "7.1 Exercise 27"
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
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

27. a. Use the result in Exercise 26 to prove that multiplication by a $2 \times 2$ orthogonal matrix is a rotation if $\det(A) = 1$ and a reflection followed by a rotation if $\det(A) = -1$.

b. In the case where the transformation in part (a) is a reflection followed by a rotation, show that the same transformation can be accomplished by a single reflection about an appropriate line through the origin. What is that line? [Hint: See Formula (6) of Section 1.8.]

## Hint

Use the two forms from Exercise 26 and compute their determinants. For part (b), write the matrix of a reflection about a line at angle $\varphi$ as $2\mathbf{u}\mathbf{u}^T - I$ with $\mathbf{u} = (\cos\varphi, \sin\varphi)$ and match it with the second form.

## Solution

**a.** By Exercise 26, $A$ is one of
$$A_1 = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}, \qquad A_2 = \begin{bmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{bmatrix}.$$
Now $\det(A_1) = \cos^2\theta+\sin^2\theta = 1$, and $A_1$ is the rotation through $\theta$. Also $\det(A_2) = -\cos^2\theta-\sin^2\theta = -1$, and
$$A_2 = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix},$$
which is the reflection about the $x$-axis followed by the rotation through $\theta$.

**b.** The reflection about the line through the origin with unit direction $\mathbf{u} = (\cos\varphi, \sin\varphi)$ has matrix
$$2\mathbf{u}\mathbf{u}^T - I = \begin{bmatrix} \cos 2\varphi & \sin 2\varphi \\ \sin 2\varphi & -\cos 2\varphi \end{bmatrix}.$$
With $\varphi = \theta/2$ this equals $A_2$. So $A_2$ is a single reflection about the line through the origin with direction $(\cos(\theta/2), \sin(\theta/2))$, whose equation is
$$-\sin(\theta/2)\,x + \cos(\theta/2)\,y = 0.$$
When $\theta \neq \pi$ this line is $y = \tan(\theta/2)\,x$, and when $\theta = \pi$ it is the $y$-axis.
