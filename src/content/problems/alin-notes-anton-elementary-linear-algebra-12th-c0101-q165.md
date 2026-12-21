---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p: 131)"
rubric_files: []
has_diagram: false
---

## Problem

A linear system whose coefficient matrix has a pivot position in every row must be consistent. Explain why this must be so.

## Hint

Count pivots against rows to bound the rank, then compare the rank of the coefficient matrix with that of the augmented matrix.

## Solution

Let the coefficient matrix $A$ be $m \times n$ with a pivot in every row. Each pivot sits in a different row, so there are $m$ pivots and $\operatorname{rank} A = m$.

The augmented matrix $[A \mid \mathbf{b}]$ has the same $m$ rows, so $\operatorname{rank}[A \mid \mathbf{b}] \le m$. Since $[A \mid \mathbf{b}]$ contains $A$ as a submatrix, also $\operatorname{rank}[A \mid \mathbf{b}] \ge \operatorname{rank} A = m$. Hence $\operatorname{rank}[A \mid \mathbf{b}] = m = \operatorname{rank} A$, and by the consistency theorem the system is consistent.

In row-reduction terms, a pivot in every row means no row of the reduced augmented matrix can have all zeros in the coefficient part together with a nonzero constant, so no row of the form $\begin{bmatrix} 0 & \cdots & 0 \mid \text{nonzero} \end{bmatrix}$ can occur.
