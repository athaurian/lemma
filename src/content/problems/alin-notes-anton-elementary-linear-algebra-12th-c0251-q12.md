---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 12
question_label: "4.4 Exercise 16"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q12.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

By using appropriate identities, where required, determine which of the following sets of vectors in $F(-\infty, \infty)$ are linearly dependent.

a. $6$, $3\sin^2 x$, $2\cos^2 x$

b. $x$, $\cos x$

c. $1$, $\sin x$, $\sin 2x$

d. $\cos 2x$, $\sin^2 x$, $\cos^2 x$

e. $(3 - x)^2$, $x^2 - 6x$, $5$

f. $0$, $\cos^3 \pi x$, $\sin^5 3\pi x$

## Hint

A set is dependent once you find a nontrivial constant combination that is identically zero. For a set you believe is independent, evaluate a supposed dependence at a few points where the resulting matrix is invertible.

## Solution

**a. Dependent.** Since $\sin^2 x + \cos^2 x = 1$, we have $6 = 2(3\sin^2 x) + 3(2\cos^2 x)$.

**b. Independent.** If $c_1 x + c_2 \cos x = 0$ for all $x$, then taking $x = 0$ gives $c_2 = 0$ and then $c_1 = 0$.

**c. Independent.** If $c_1 + c_2\sin x + c_3\sin 2x = 0$, then $x = 0$ gives $c_1 = 0$, $x = \pi/2$ gives $c_2 = 0$, and $x = \pi/4$ gives $c_3 = 0$.

**d. Dependent.** The identity $\cos 2x = \cos^2 x - \sin^2 x$ is a nontrivial constant combination.

**e. Dependent.** $(3 - x)^2 = x^2 - 6x + 9 = (x^2 - 6x) + \tfrac{9}{5}\cdot 5$.

**f. Dependent.** The set contains the zero vector.

To certify the independent sets, sample the functions at points where the resulting matrix is invertible. For part (b), the sampled matrix at $x = 0$ and $x = \pi/2$ is $\begin{bmatrix} 0 & 1 \\ \pi/2 & 0 \end{bmatrix}$ with determinant $-\pi/2 \neq 0$. For part (c), the samples at $x = 0, \pi/2, \pi/4$ give the matrix
$$\begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 1 & \tfrac{\sqrt{2}}{2} & 1 \end{bmatrix},$$
whose determinant is $1 \neq 0$. A nontrivial linear combination vanishing identically would also vanish at these points, so these determinants prove independence.
