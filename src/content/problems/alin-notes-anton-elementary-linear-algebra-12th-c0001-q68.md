---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 38)"
rubric_files: []
has_diagram: false
---

## Problem

a. If $A$ is a matrix with three rows and five columns, then what is the maximum possible number of leading 1's in its reduced row echelon form?

b. If $B$ is a matrix with three rows and six columns, then what is the maximum possible number of parameters in the general solution of the linear system with augmented matrix $B$?

c. If $C$ is a matrix with five rows and three columns, then what is the minimum possible number of rows of zeros in any row echelon form of $C$?

## Hint

Each leading 1 occupies its own row and column. Parameters are the unconstrained unknowns, namely unknowns minus leading variables.

## Solution

a. At most one leading 1 per row, so at most 3 (attained when three pivot positions exist).

b. $B$ is the augmented matrix of a system with $6 - 1 = 5$ unknowns. A nonzero $3 \times 6$ matrix has rank at least 1, so the number of parameters is $5 - r \le 4$. If $B$ is allowed to be the zero matrix (rank 0), all 5 unknowns are parameters, so the literal maximum is 5. The standard answer for a nonzero system is 4.

c. A $5 \times 3$ matrix has at most 3 pivot positions, one per column, so at least $5 - 3 = 2$ rows are zero rows.
