---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 109
question_label: "4.7 Exercise 14"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

To write the coordinate vector for a vector, it is necessary to specify an order for the vectors in the basis. If $P$ is the transition matrix from a basis $B'$ to a basis $B$, what is the effect on $P$ if we reverse the order of vectors in $B$ from $\mathbf{v}_1, \ldots, \mathbf{v}_n$ to $\mathbf{v}_n, \ldots, \mathbf{v}_1$? What is the effect on $P$ if we reverse the order of vectors in both $B'$ and $B$?

## Hint

The columns of $P$ are the coordinate vectors of the old basis vectors relative to the new basis. Reversing a basis reverses the entries of every coordinate vector.

## Solution

Let $J$ denote the $n \times n$ reversal matrix, which has $1$'s on the anti-diagonal and exchanges the order of the entries of a vector: $J(c_1, \ldots, c_n) = (c_n, \ldots, c_1)$.

Reversing the order of the vectors in $B$ reverses the entries of each coordinate vector $[\mathbf{u}'_i]_B$, so each column of $P$ is reversed. This is the same as reversing the rows of $P$: the new matrix is $JP$.

If both $B'$ and $B$ are reversed, the columns of $P$ are also permuted in reverse order, so the result is $JPJ$: both the rows and the columns of $P$ are reversed.
