---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 12
question_label: "7.5 Exercise 12"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q12.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–12, show that $A$ is unitary, and find $A^{-1}$.
$$A = \begin{bmatrix} \frac{1}{\sqrt{3}}(-1+i) & \frac{1}{\sqrt{6}}(1-i) \\[4pt] \frac{1}{\sqrt{3}} & \frac{2}{\sqrt{6}} \end{bmatrix}$$

## Hint

Check that the two columns are orthonormal in $\mathbb{C}^{2}$.

## Solution

Let the columns be $\mathbf{c}_1 = \left(\frac{-1+i}{\sqrt3}, \frac{1}{\sqrt3}\right)$ and $\mathbf{c}_2 = \left(\frac{1-i}{\sqrt6}, \frac{2}{\sqrt6}\right)$. Then
$$\|\mathbf{c}_1\|^{2} = \frac{2}{3}+\frac{1}{3} = 1, \qquad \|\mathbf{c}_2\|^{2} = \frac{2}{6}+\frac{4}{6} = 1,$$
and
$$\mathbf{c}_1 \cdot \mathbf{c}_2 = \overline{\left(\frac{-1+i}{\sqrt3}\right)}\frac{1-i}{\sqrt6} + \frac{1}{\sqrt3}\cdot\frac{2}{\sqrt6} = \frac{(-1-i)(1-i)}{3\sqrt2} + \frac{2}{3\sqrt2} = \frac{-2}{3\sqrt2} + \frac{2}{3\sqrt2} = 0.$$
So $A$ is unitary and
$$A^{-1} = A^{*} = \begin{bmatrix} \frac{1}{\sqrt{3}}(-1-i) & \frac{1}{\sqrt{3}} \\[4pt] \frac{1}{\sqrt{6}}(1+i) & \frac{2}{\sqrt{6}} \end{bmatrix}.$$
