---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

Let $Ax = b$ be a linear system of $n$ equations in $n$ unknowns, and assume that $A$ is an invertible matrix that can be reduced to row echelon form without row interchanges. How many additions and multiplications are required to solve the system by the method of Example 1?

## Hint

Count the operations in the $LU$-decomposition, in the forward substitution $Ly = b$, and in the back substitution $Ux = y$.

## Solution

Treat divisions as multiplications and subtractions as additions.

$LU$-decomposition. At step $k$ ($k = 1, \ldots, n-1$) there are $n-k$ rows below the pivot. Each row needs one division for its multiplier and then $n-k$ multiplications and $n-k$ additions to update the row. Thus

$$\text{multiplications/divisions} = \sum_{k=1}^{n-1}(n-k)(n-k+1) = \frac{n^3-n}{3}, \qquad \text{additions} = \sum_{k=1}^{n-1}(n-k)^2 = \frac{n(n-1)(2n-1)}{6}.$$

Forward substitution $Ly = b$ ($L$ lower triangular with nonzero diagonal). Row $i$ needs $i-1$ multiplications, $i-1$ additions, and one division, hence $\frac{n(n+1)}{2}$ multiplications/divisions and $\frac{n(n-1)}{2}$ additions in total.

Back substitution $Ux = y$ ($U$ upper triangular). Row $i$ needs $n-i$ multiplications and $n-i$ additions, hence $\frac{n(n-1)}{2}$ of each in total.

Totals:

$$\text{multiplications/divisions} = \frac{n^3-n}{3} + n^2, \qquad \text{additions} = \frac{n(n-1)(2n+5)}{6}.$$

For large $n$ both counts are on the order of $n^3/3$, so the whole method costs about $\frac{2}{3}n^3$ flops.
