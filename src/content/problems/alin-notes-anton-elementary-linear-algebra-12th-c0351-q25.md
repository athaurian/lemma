---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 25
question_label: "Chapter 5 Supplementary Exercise 2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q25.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 353 / book p. 339)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the eigenvalues of

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ k^3 & -3k^2 & 3k \end{bmatrix}$$

## Hint

Expand $\det(\lambda I - A)$ along the first row, or recognize the pattern $(a-b)^3$.

## Solution

Expanding the characteristic determinant along the first row,

$$\det(\lambda I - A) = \lambda(\lambda^2 - 3k\lambda + 3k^2) - (k^3 - 3k^2\lambda) = \lambda^3 - 3k\lambda^2 + 3k^2\lambda - k^3 = (\lambda - k)^3.$$

Hence the only eigenvalue is $\lambda = k$, with algebraic multiplicity 3.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q25.py` checks the characteristic polynomial and the eigenvalues.
