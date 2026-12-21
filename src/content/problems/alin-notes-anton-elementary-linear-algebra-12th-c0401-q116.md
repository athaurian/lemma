---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 116
question_label: "7.2 Technology Exercise T3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q116.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a spectral decomposition of the matrix $A$ in Exercise T2.

## Hint

Use the orthogonal diagonalization from Exercise T2 and write $A = \sum \lambda_i \mathbf{u}_i \mathbf{u}_i^T$.

## Solution

From Exercise T2, $A$ has eigenvalues $-12$, $-3$, $-3$ with orthonormal eigenvectors
$$\mathbf{u}_1 = \frac{1}{3}\begin{bmatrix} 1 \\ -2 \\ 2 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix}, \qquad \mathbf{u}_3 = \frac{1}{3\sqrt{5}}\begin{bmatrix} -2 \\ 4 \\ 5 \end{bmatrix}.$$
Hence the spectral decomposition is
$$A = -12\mathbf{u}_1\mathbf{u}_1^T - 3\mathbf{u}_2\mathbf{u}_2^T - 3\mathbf{u}_3\mathbf{u}_3^T,$$
that is,
$$A = -\frac{4}{3}\begin{bmatrix} 1 & -2 & 2 \\ -2 & 4 & -4 \\ 2 & -4 & 4 \end{bmatrix} - \frac{3}{5}\begin{bmatrix} 4 & 2 & 0 \\ 2 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix} - \frac{1}{15}\begin{bmatrix} 4 & -8 & -10 \\ -8 & 16 & 20 \\ -10 & 20 & 25 \end{bmatrix}.$$
