---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 151
question_label: "4.8 Exercise 32"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 289 / book p. 275)"
rubric_files: []
references:
  - kind: theorem
    label: "Theorem 4.8.4"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 282
    excerpt: "If a matrix $R$ is in row echelon form, then the row vectors with the leading 1's (the nonzero row vectors) form a basis for the row space of $R$, and the column vectors with the leading 1's of the row vectors form a basis for the column space of $R$."
has_diagram: false
has_illegible: false
---

## Problem

Prove Theorem 4.8.4.

## Hint

Restrict the nonzero rows to the pivot columns. The result is upper triangular with $1$'s on the diagonal, hence invertible.

## Solution

Let $R$ be an $m \times n$ matrix in row echelon form with nonzero rows $\mathbf{r}_1, \ldots, \mathbf{r}_r$ and leading $1$'s in columns $j_1 < j_2 < \cdots < j_r$.

**Row space.** The nonzero rows span the row space by definition (the zero rows add nothing). To prove independence, suppose $c_1\mathbf{r}_1 + \cdots + c_r\mathbf{r}_r = \mathbf{0}$. Look only at the pivot columns $j_1, \ldots, j_r$. The $r \times r$ matrix $M$ whose $(i, k)$ entry is the $j_k$-entry of $\mathbf{r}_i$ is upper triangular with $1$'s on the diagonal, because in row echelon form the entries below a leading $1$ are zero. Hence $M$ is invertible, and $(c_1, \ldots, c_r)M = \mathbf{0}$ forces $c_1 = \cdots = c_r = 0$. So the nonzero rows form a basis for the row space.

**Column space.** The pivot columns $\mathbf{c}_{j_1}, \ldots, \mathbf{c}_{j_r}$ of $R$ are linearly independent by the same argument (their entries in the pivot rows form an invertible triangular matrix). Every other column is a linear combination of the pivot columns to its left: process the columns from left to right, and use the equation from each pivot row to determine the coefficient of the corresponding pivot column. Hence the pivot columns span the column space and form a basis.
