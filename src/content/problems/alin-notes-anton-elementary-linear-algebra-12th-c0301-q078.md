---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q078"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 78
question_label: "5.1 Exercise 13"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q078.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–14, find the characteristic equation of the matrix by inspection.

$$A = \begin{bmatrix} 3 & 0 & 0 \\ -2 & 7 & 0 \\ 4 & 8 & 1 \end{bmatrix}$$

## Hint

For a triangular matrix, the characteristic polynomial is the product of the diagonal entries of $\lambda I - A$.

## Solution

The matrix $A$ is lower triangular, and so is $\lambda I - A$:

$$\lambda I - A = \begin{bmatrix} \lambda - 3 & 0 & 0 \\ 2 & \lambda - 7 & 0 \\ -4 & -8 & \lambda - 1 \end{bmatrix}.$$

The determinant of a triangular matrix is the product of its diagonal entries, so

$$\det(\lambda I - A) = (\lambda - 3)(\lambda - 7)(\lambda - 1).$$

The characteristic equation is $(\lambda - 3)(\lambda - 7)(\lambda - 1) = 0$.
