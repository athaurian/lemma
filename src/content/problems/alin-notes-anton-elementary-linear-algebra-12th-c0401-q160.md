---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 160
question_label: "7.4 Exercise 4"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q160.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, find the maximum and minimum values of the given quadratic form subject to the constraint $x^2 + y^2 = 1$, and determine the values of $x$ and $y$ at which the maximum and minimum occur.

$$5x^2 + 5xy$$

## Hint

Form the symmetric matrix $A = \begin{bmatrix} 5 & 5/2 \\ 5/2 & 0 \end{bmatrix}$ and compute its eigenvalues and unit eigenvectors.

## Solution

The symmetric matrix of $5x^2 + 5xy$ is
$$A = \begin{bmatrix} 5 & \frac{5}{2} \\ \frac{5}{2} & 0 \end{bmatrix},$$
with characteristic polynomial
$$\det(\lambda I - A) = \lambda^2 - 5\lambda - \frac{25}{4}.$$
The eigenvalues are
$$\lambda_{\max} = \frac{5 + 5\sqrt{2}}{2} = \frac{5(1 + \sqrt{2})}{2}, \qquad \lambda_{\min} = \frac{5 - 5\sqrt{2}}{2} = \frac{5(1 - \sqrt{2})}{2}.$$
The corresponding unit eigenvectors are
$$\mathbf{u}_{\max} = \left(\cos\frac{\pi}{8}, \sin\frac{\pi}{8}\right), \qquad \mathbf{u}_{\min} = \left(-\sin\frac{\pi}{8}, \cos\frac{\pi}{8}\right).$$
Hence the maximum is $\frac{5(1 + \sqrt{2})}{2}$ at $(x, y) = \pm\left(\cos\frac{\pi}{8}, \sin\frac{\pi}{8}\right)$ and the minimum is $\frac{5(1 - \sqrt{2})}{2}$ at $(x, y) = \pm\left(-\sin\frac{\pi}{8}, \cos\frac{\pi}{8}\right)$.
