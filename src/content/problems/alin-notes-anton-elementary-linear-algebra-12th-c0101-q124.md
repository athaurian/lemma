---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q124.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 128)"
rubric_files: []
has_diagram: false
---

## Problem

A company produces Web design, software, and networking services. View the company as an open economy described by the accompanying table, where input is in dollars needed for \$1.00 of output.

| Provider | Input Required per Dollar Output | | |
| --- | --- | --- | --- |
| | Web Design | Software | Networking |
| Web Design | \$0.40 | \$0.20 | \$0.45 |
| Software | \$0.30 | \$0.35 | \$0.30 |
| Networking | \$0.15 | \$0.10 | \$0.20 |

(a) Find the consumption matrix for the company.
(b) Suppose that the customers (the open sector) have a demand for \$5400 worth of Web design, \$2700 worth of software, and \$900 worth of networking. Use row reduction to find a production vector that will meet this demand exactly.

## Hint

Read the table columns as Web design, software and networking. For (b), row-reduce $[I - C \mid \mathbf{d}]$ with $\mathbf{d} = \begin{bmatrix} 5400 \\ 2700 \\ 900 \end{bmatrix}$.

## Solution

(a) Reading the table column by column,
$$C = \begin{bmatrix} 0.40 & 0.20 & 0.45 \\ 0.30 & 0.35 & 0.30 \\ 0.15 & 0.10 & 0.20 \end{bmatrix}.$$

(b) The column sums of $C$ are $0.85$, $0.65$ and $0.95$, all less than 1, so $I - C$ is invertible and the economy is productive. Row-reducing $[I - C \mid \mathbf{d}]$ gives
$$\begin{bmatrix} 1 & 0 & 0 & \frac{9378000}{479} \\ 0 & 1 & 0 & \frac{7830000}{479} \\ 0 & 0 & 1 & \frac{3276000}{479} \end{bmatrix},$$
so
$$\mathbf{x} = \begin{bmatrix} \frac{9378000}{479} \\ \frac{7830000}{479} \\ \frac{3276000}{479} \end{bmatrix} \approx \begin{bmatrix} 19{,}578.29 \\ 16{,}346.56 \\ 6{,}839.25 \end{bmatrix}.$$
The demand can be met exactly by producing about \$19,578.29 of Web design, \$16,346.56 of software and \$6,839.25 of networking.
