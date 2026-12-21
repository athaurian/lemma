---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 50
question_label: "Supplementary Exercise 1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q50.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Verify that each matrix is orthogonal, and find its inverse.

a. $\begin{bmatrix} \frac{4}{5} & \frac{3}{5} \\[2pt] \frac{3}{5} & -\frac{4}{5} \end{bmatrix}$

b. $\begin{bmatrix} \frac{4}{5} & 0 & -\frac{3}{5} \\[2pt] -\frac{9}{25} & \frac{4}{5} & -\frac{12}{25} \\[2pt] \frac{12}{25} & \frac{3}{5} & \frac{16}{25} \end{bmatrix}$

## Hint

A matrix $Q$ is orthogonal when its rows (or columns) are orthonormal, and then $Q^{-1} = Q^{T}$.

## Solution

**a.** The rows $\left(\frac45, \frac35\right)$ and $\left(\frac35, -\frac45\right)$ both have norm $1$ and dot product $\frac{12}{25} - \frac{12}{25} = 0$, so the matrix is orthogonal. Since it is symmetric,
$$Q^{-1} = Q^{T} = \begin{bmatrix} \frac{4}{5} & \frac{3}{5} \\[2pt] \frac{3}{5} & -\frac{4}{5} \end{bmatrix}.$$

**b.** Each row has norm $1$ (for instance $\left(\frac{12}{25}\right)^{2} + \left(\frac35\right)^{2} + \left(\frac{16}{25}\right)^{2} = \frac{144+225+256}{625} = 1$) and distinct rows are orthogonal, so the matrix is orthogonal. Hence
$$Q^{-1} = Q^{T} = \begin{bmatrix} \frac{4}{5} & -\frac{9}{25} & \frac{12}{25} \\[2pt] 0 & \frac{4}{5} & \frac{3}{5} \\[2pt] -\frac{3}{5} & -\frac{12}{25} & \frac{16}{25} \end{bmatrix}.$$
