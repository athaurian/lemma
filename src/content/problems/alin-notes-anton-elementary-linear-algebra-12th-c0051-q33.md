---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q33.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 53)"
rubric_files: []
has_diagram: false
---

## Problem

33. Suppose that type I items cost \$1 each, type II items cost \$2 each, and type III items cost \$3 each. Also, suppose that the accompanying table describes the number of items of each type purchased during the first four months of the year.

| TABLE Ex-33 | Type I | Type II | Type III |
| --- | --- | --- | --- |
| Jan. | 3 | 4 | 3 |
| Feb. | 5 | 6 | 0 |
| Mar. | 2 | 9 | 4 |
| Apr. | 1 | 1 | 7 |

What information is represented by the following product?
$$\begin{bmatrix}3&4&3\\5&6&0\\2&9&4\\1&1&7\end{bmatrix}\begin{bmatrix}1\\2\\3\end{bmatrix}$$

## Hint

Each row of the table times the price vector gives the total cost for one month.

## Solution

The product is $\begin{bmatrix}20\\17\\32\\24\end{bmatrix}$.

The vector $\begin{bmatrix}1\\2\\3\end{bmatrix}$ lists the unit prices, so the $k$th entry of the product is the total amount spent in month $k$: Jan. \$20, Feb. \$17, Mar. \$32, Apr. \$24. For example, January cost $3(1)+4(2)+3(3)=20$.
