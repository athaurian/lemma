---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 39
question_label: "T2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q39.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 54)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Suppose that a manufacturer uses Type I items at \$1.35 each, Type II items at \$2.15 each, and Type III items at \$3.95 each. Suppose also that the accompanying table describes the purchases of those items (in thousands of units) for the first quarter of the year. Find a matrix product, the computation of which produces a matrix that lists the manufacturer's expenditure in each month of the first quarter. Compute that product.

| | Type I | Type II | Type III |
| --- | --- | --- | --- |
| Jan. | 3.1 | 4.2 | 3.5 |
| Feb. | 5.1 | 6.8 | 0 |
| Mar. | 2.2 | 9.5 | 4.0 |
| Apr. | 1.0 | 1.0 | 7.4 |

## Hint

Multiply the $4\times3$ purchase table on the right by the $3\times1$ vector of unit prices.

## Solution

Let $P=\begin{bmatrix}3.1&4.2&3.5\\5.1&6.8&0\\2.2&9.5&4.0\\1.0&1.0&7.4\end{bmatrix}$ and $\mathbf{c}=\begin{bmatrix}1.35\\2.15\\3.95\end{bmatrix}$. Then
$$P\mathbf{c}=\begin{bmatrix}27.04\\21.505\\39.195\\32.73\end{bmatrix},$$
so the expenditures are \$27,040, \$21,505, \$39,195, and \$32,730 for January through April (thousands of dollars, since the purchases are in thousands of units).
