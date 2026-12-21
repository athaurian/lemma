---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 10
question_label: "7.5 Exercise 10"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q10.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–12, show that $A$ is unitary, and find $A^{-1}$.
$$A = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\[2pt] -\frac{1}{2}(1+i) & \frac{1}{2}(1+i) \end{bmatrix}$$

## Hint

Check that the columns are orthonormal under the complex inner product, then use $A^{-1} = A^{*}$.

## Solution

The columns are $\mathbf{c}_1 = \left(\frac{1}{\sqrt2}, -\frac{1+i}{2}\right)$ and $\mathbf{c}_2 = \left(\frac{1}{\sqrt2}, \frac{1+i}{2}\right)$. Each has norm $1$:
$$\|\mathbf{c}_1\|^{2} = \frac12 + \left|\frac{1+i}{2}\right|^{2} = \frac12 + \frac12 = 1, \qquad \|\mathbf{c}_2\|^{2} = \frac12 + \frac12 = 1,$$
and
$$\mathbf{c}_1 \cdot \mathbf{c}_2 = \frac12 + \overline{\left(-\frac{1+i}{2}\right)}\frac{1+i}{2} = \frac12 + \left(-\frac{1-i}{2}\right)\frac{1+i}{2} = \frac12 - \frac12 = 0.$$
So $A$ is unitary and
$$A^{-1} = A^{*} = \begin{bmatrix} \frac{1}{\sqrt{2}} & -\frac{1}{2}(1-i) \\[2pt] \frac{1}{\sqrt{2}} & \frac{1}{2}(1-i) \end{bmatrix}.$$
