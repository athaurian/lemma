---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 77
question_label: "7.1 Exercise 28"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q77.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

28. In each part, use the result in Exercise 27(a) to determine whether multiplication by $A$ is a rotation or a reflection followed by rotation. Find the angle of rotation in both cases, and in the case where it is a reflection followed by a rotation find an equation for the line through the origin referenced in Exercise 27(b).

a. $A = \begin{bmatrix} -1/\sqrt{2} & 1/\sqrt{2} \\ -1/\sqrt{2} & -1/\sqrt{2} \end{bmatrix}$ b. $A = \begin{bmatrix} -1/2 & \sqrt{3}/2 \\ \sqrt{3}/2 & 1/2 \end{bmatrix}$

## Hint

Compute $\det(A)$ to decide the type. Then match $A$ with one of the two forms in Exercise 26 to read off $\theta$. In the reflection case the single reflection line has direction $(\cos(\theta/2), \sin(\theta/2))$.

## Solution

**a.** Here
$$\det(A) = \left(-\frac{1}{\sqrt{2}}\right)\left(-\frac{1}{\sqrt{2}}\right)-\left(\frac{1}{\sqrt{2}}\right)\left(-\frac{1}{\sqrt{2}}\right) = \frac{1}{2}+\frac{1}{2} = 1,$$
so multiplication by $A$ is a rotation. Matching $A$ with $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ gives $\cos\theta = -1/\sqrt{2}$ and $\sin\theta = -1/\sqrt{2}$, so $\theta = 5\pi/4$.

**b.** Here
$$\det(A) = \left(-\frac{1}{2}\right)\left(\frac{1}{2}\right)-\left(\frac{\sqrt{3}}{2}\right)\left(\frac{\sqrt{3}}{2}\right) = -\frac{1}{4}-\frac{3}{4} = -1,$$
so multiplication by $A$ is a reflection followed by a rotation. Matching $A$ with $\begin{bmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{bmatrix}$ gives $\cos\theta = -1/2$ and $\sin\theta = \sqrt{3}/2$, so the rotation angle is $\theta = 2\pi/3$. The equivalent single reflection is about the line with direction $(\cos(\pi/3), \sin(\pi/3)) = (1/2, \sqrt{3}/2)$, that is,
$$y = \sqrt{3}\,x.$$
