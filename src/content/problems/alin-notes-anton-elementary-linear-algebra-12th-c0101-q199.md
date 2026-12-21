---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q199"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q199.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, show that the value of the determinant is independent of $\theta$.

(a)
$$\begin{vmatrix} \sin\theta & \cos\theta \\ -\cos\theta & \sin\theta \end{vmatrix}$$

(b)
$$\begin{vmatrix} \sin\theta & \cos\theta & 0 \\ -\cos\theta & \sin\theta & 0 \\ \sin\theta - \cos\theta & \sin\theta + \cos\theta & 1 \end{vmatrix}$$

## Hint

Expand each determinant and use $\sin^{2}\theta + \cos^{2}\theta = 1$.

## Solution

(a) Expanding the $2 \times 2$ determinant:

$$\begin{vmatrix} \sin\theta & \cos\theta \\ -\cos\theta & \sin\theta \end{vmatrix} = (\sin\theta)(\sin\theta) - (\cos\theta)(-\cos\theta) = \sin^{2}\theta + \cos^{2}\theta = 1.$$

(b) Expand along the third column, whose entries are $0, 0, 1$. Only the entry $1$ at position $(3,3)$ contributes, with cofactor sign $(-1)^{3+3} = +1$:

$$\begin{vmatrix} \sin\theta & \cos\theta & 0 \\ -\cos\theta & \sin\theta & 0 \\ \sin\theta - \cos\theta & \sin\theta + \cos\theta & 1 \end{vmatrix} = 1 \cdot \begin{vmatrix} \sin\theta & \cos\theta \\ -\cos\theta & \sin\theta \end{vmatrix} = 1.$$

Both values equal $1$ for every $\theta$, so neither determinant depends on $\theta$.
