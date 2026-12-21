---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q132.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat Exercise 12, but this time stop when all corresponding entries in two successive eigenvector approximations differ by less than $0.01$ in absolute value.

## Hint

Use the same Euclidean scaling and compare $x_k$ with $x_{k-1}$ entry by entry.

## Solution

With the same starting vectors as in Exercise 12:

(a) For $A = \begin{bmatrix} 1 & 3 & 3 \\ 3 & 4 & -1 \\ 3 & -1 & 10 \end{bmatrix}$, the first pair of successive iterates for which every entry differs by less than $0.01$ occurs at $k = 7$, giving

$$\lambda \approx 10.909, \qquad x_7 \approx (0.2910, -0.0048, 0.9567).$$

(b) For $A = \begin{bmatrix} 1 & 0 & 1 & 1 \\ 0 & 2 & -1 & 1 \\ -1 & 4 & 1 & 1 \\ 1 & 1 & 1 & 8 \end{bmatrix}$, the criterion is first met at $k = 4$, giving

$$\lambda \approx 8.4668, \qquad x_4 \approx (0.1525, 0.1218, 0.1678, 0.9663).$$
