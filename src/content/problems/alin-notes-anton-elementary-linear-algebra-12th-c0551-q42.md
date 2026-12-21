---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 42
question_label: "10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q42.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 558 / book p. 544)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 9"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q41"
has_diagram: false
has_illegible: false
---

## Problem

Find a reduced singular value decomposition and a reduced singular value expansion of the matrix $A$ in Exercise 9.

## Hint

Exercise 9 gives the full SVD of $A = \begin{bmatrix} 1 & 1 \\ 0 & 0 \\ 1 & 1 \end{bmatrix}$ with rank $1$. Keep the single nonzero singular value.

## Solution

From Exercise 9, $\sigma_1 = 2$,
$$
\mathbf{u}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \qquad \mathbf{v}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}.
$$
The reduced singular value decomposition is
$$
A = \mathbf{u}_1\sigma_1\mathbf{v}_1^T = \begin{bmatrix} 1/\sqrt{2} \\ 0 \\ 1/\sqrt{2} \end{bmatrix}\begin{bmatrix} 2 \end{bmatrix}\begin{bmatrix} 1/\sqrt{2} & 1/\sqrt{2} \end{bmatrix}.
$$
The reduced singular value expansion is the same single rank-one term written out:
$$
A = 2\left(\frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}\right)\left(\frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \end{bmatrix}\right)
= \begin{bmatrix} 1 & 1 \\ 0 & 0 \\ 1 & 1 \end{bmatrix}.
$$
