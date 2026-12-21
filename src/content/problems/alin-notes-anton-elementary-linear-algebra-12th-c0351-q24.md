---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 24
question_label: "Chapter 5 Supplementary Exercise 1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 353 / book p. 339)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Show that if $0 < \theta < \pi$, then

$$A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$$

has no real eigenvalues and consequently no real eigenvectors.

b. Give a geometric explanation of the result in part (a).

## Hint

Compute the characteristic polynomial and look at its discriminant. Geometrically, $A$ rotates the plane through the angle $\theta$.

## Solution

a. The characteristic polynomial is

$$\det(\lambda I - A) = (\lambda-\cos\theta)^2 + \sin^2\theta = \lambda^2 - 2\cos\theta\,\lambda + 1$$

Its discriminant is $4\cos^2\theta - 4 = -4\sin^2\theta$, which is negative because $0<\theta<\pi$ gives $\sin\theta \neq 0$. Hence the eigenvalues are

$$\lambda = \cos\theta \pm i\sin\theta = e^{\pm i\theta},$$

which are not real. A real eigenvector would have to belong to a real eigenvalue, so there are no real eigenvectors either.

b. Multiplication by $A$ rotates every vector in the plane counterclockwise through the angle $\theta$. When $0<\theta<\pi$ the rotation moves every nonzero vector to a genuinely different direction, so no nonzero vector is mapped onto a scalar multiple of itself.

