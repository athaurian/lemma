---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 0
question_label: "T1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q137.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

T1. The following table describes an open economy with three sectors in which the table entries are the dollar inputs required to produce one dollar of output. The outside demand during a 1-week period is \$50,000 of coal, \$75,000 of electricity, and \$1,250,000 of manufacturing. Determine whether the economy can meet the demand.

| Provider | Electricity | Coal | Manufacturing |
| --- | --- | --- | --- |
| Electricity | \$0.1 | \$0.25 | \$0.2 |
| Coal | \$0.3 | \$0.4 | \$0.5 |
| Manufacturing | \$0.1 | \$0.15 | \$0.1 |

## Hint

Use the sector order Electricity, Coal, Manufacturing for both the consumption matrix and the demand vector, then solve $(I - C)\mathbf{x} = \mathbf{d}$ and check whether $\mathbf{x} \ge \mathbf{0}$.

## Solution

In the order Electricity, Coal, Manufacturing,
$$C = \begin{bmatrix} 0.1 & 0.25 & 0.2 \\ 0.3 & 0.4 & 0.5 \\ 0.1 & 0.15 & 0.1 \end{bmatrix}, \qquad \mathbf{d} = \begin{bmatrix} 75000 \\ 50000 \\ 1250000 \end{bmatrix}.$$

The column sums of $C$ are $0.5$, $0.8$ and $0.8$, all less than 1, so $I - C$ is invertible with a nonnegative inverse and the economy is productive. Solving $(I - C)\mathbf{x} = \mathbf{d}$,
$$\mathbf{x} = (I - C)^{-1}\mathbf{d} = \begin{bmatrix} \frac{141550000}{127} \\ \frac{280400000}{127} \\ \frac{238850000}{127} \end{bmatrix} \approx \begin{bmatrix} 1{,}114{,}566.93 \\ 2{,}207{,}874.02 \\ 1{,}880{,}708.66 \end{bmatrix},$$
that is, about \$1,114,566.93 of electricity, \$2,207,874.02 of coal and \$1,880,708.66 of manufacturing. All three values are nonnegative, so the economy can meet the demand.
