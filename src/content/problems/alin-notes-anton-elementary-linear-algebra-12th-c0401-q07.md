---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 7
question_label: "6.5 Exercise 7"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs

7. Prove that the matrix $M$ in Equation (3) has linearly independent columns if and only if at least two of the numbers $x_1, x_2, \ldots, x_n$ are distinct.

## Hint

The two columns of $M$ are the constant vector $\mathbf{1}$ and the vector $\mathbf{x} = (x_1, \ldots, x_n)$. Compare what dependence between them means for the entries $x_i$.

## Solution

The matrix in Equation (3) has rows $[1, x_i]$, so its columns are $\mathbf{1} = (1, \ldots, 1)$ and $\mathbf{x} = (x_1, \ldots, x_n)$.

If all $x_i$ are equal, say $x_i = c$ for every $i$, then $\mathbf{x} = c\mathbf{1}$, so the columns are linearly dependent.

Now suppose two entries differ, say $x_j \neq x_k$, and suppose $\alpha\mathbf{1} + \beta\mathbf{x} = \mathbf{0}$.

Then $\alpha + \beta x_i = 0$ for every $i$. Subtracting the equations for $i = j$ and $i = k$ gives $\beta(x_j - x_k) = 0$.

Since $x_j \neq x_k$ this forces $\beta = 0$, and then $\alpha = 0$. Thus the only dependence is trivial, so the columns are linearly independent.
