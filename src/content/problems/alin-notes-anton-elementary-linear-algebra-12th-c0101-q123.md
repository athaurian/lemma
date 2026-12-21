---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q123.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 128)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the open economy described by the accompanying table, where the input is in dollars needed for \$1.00 of output.

| Provider | Input Required per Dollar Output | | |
| --- | --- | --- | --- |
| | Housing | Food | Utilities |
| Housing | \$0.10 | \$0.60 | \$0.40 |
| Food | \$0.30 | \$0.20 | \$0.30 |
| Utilities | \$0.40 | \$0.10 | \$0.20 |

(a) Find the consumption matrix for the economy.
(b) Suppose that the open sector has a demand for \$1930 worth of housing, \$3860 worth of food, and \$5790 worth of utilities. Use row reduction to find a production vector that will meet this demand exactly.

## Hint

The columns of the consumption matrix are the sectors Housing, Food and Utilities in that order. For (b), row-reduce the augmented matrix $[I - C \mid \mathbf{d}]$.

## Solution

(a) Reading the table column by column,
$$C = \begin{bmatrix} 0.10 & 0.60 & 0.40 \\ 0.30 & 0.20 & 0.30 \\ 0.40 & 0.10 & 0.20 \end{bmatrix}.$$

(b) With $\mathbf{d} = \begin{bmatrix} 1930 \\ 3860 \\ 5790 \end{bmatrix}$ we row-reduce $[I - C \mid \mathbf{d}]$. Multiplying each row by 10 to clear the decimals,
$$\begin{bmatrix} 9 & -6 & -4 & 19300 \\ -3 & 8 & -3 & 38600 \\ -4 & -1 & 8 & 57900 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 0 & 0 & 31500 \\ 0 & 1 & 0 & 26500 \\ 0 & 0 & 1 & 26300 \end{bmatrix}.$$
The system is consistent, and the production vector is $\mathbf{x} = \begin{bmatrix} 31500 \\ 26500 \\ 26300 \end{bmatrix}$, that is, \$31,500 of housing, \$26,500 of food and \$26,300 of utilities.
