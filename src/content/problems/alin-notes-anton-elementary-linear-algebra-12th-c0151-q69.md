---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q69.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

26. Use Cramer's rule to solve for $x'$ and $y'$ in terms of $x$ and $y$.

$$x = x'\cos\theta - y'\sin\theta, \qquad y = x'\sin\theta + y'\cos\theta$$

## Hint

The coefficient matrix is a rotation matrix. Its determinant is $\cos^2\theta + \sin^2\theta = 1$.

## Solution

The coefficient matrix is $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ with determinant $\cos^2\theta + \sin^2\theta = 1$. By Cramer's rule,

$$x' = \begin{vmatrix} x & -\sin\theta \\ y & \cos\theta \end{vmatrix} = x\cos\theta + y\sin\theta, \qquad y' = \begin{vmatrix} \cos\theta & x \\ \sin\theta & y \end{vmatrix} = -x\sin\theta + y\cos\theta.$$
