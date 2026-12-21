---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.5 (Data Compression Using Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 31
question_label: "9.5 Exercise 9"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 599 / book p. A41, Answers to Exercises)"
has_diagram: false
has_illegible: false
---

## Problem

Suppose $A$ is a $200 \times 500$ matrix. How many numbers must be stored in the rank $100$ approximation of $A$? Compare this with the number of entries of $A$.

## Hint

For a rank $r$ approximation of an $m \times n$ matrix, store $r$ singular values, $rm$ entries of the left singular vectors, and $rn$ entries of the right singular vectors, for $r(m + n + 1)$ numbers in total.

## Solution

Here $m = 200$, $n = 500$, and $r = 100$. The rank $100$ approximation
$$
A_{100} = \sigma_1\mathbf{u}_1\mathbf{v}_1^T + \cdots + \sigma_{100}\mathbf{u}_{100}\mathbf{v}_{100}^T
$$
requires storing $100$ singular values, the $100$ vectors $\mathbf{u}_j$ of length $200$, and the $100$ vectors $\mathbf{v}_j$ of length $500$:
$$
100 + 100(200) + 100(500) = 100(200 + 500 + 1) = 70{,}100 \text{ numbers}.
$$
The full matrix $A$ has $200 \cdot 500 = 100{,}000$ entries, so the approximation stores about $30\%$ fewer numbers.

## Rubric Notes

Official answer (Answers to Exercises, p. A41): 70,100 numbers must be stored. $A$ has 100,000 entries.
