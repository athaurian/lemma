---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 42
question_label: "Chapter 5 Supplementary Exercise 19"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q42.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be a $3 \times 3$ matrix, one of whose eigenvalues is $1$. Given that both the sum and the product of all three eigenvalues is $6$, what are the possible values for the remaining two eigenvalues?

## Hint

Let the remaining eigenvalues be $\mu$ and $\nu$. Then $1+\mu+\nu = 6$ and $1 \cdot \mu \cdot \nu = 6$.

## Solution

Let the eigenvalues be $1, \mu, \nu$. Then

$$1+\mu+\nu = 6 \implies \mu+\nu = 5, \qquad 1\cdot\mu\cdot\nu = 6 \implies \mu\nu = 6.$$

Thus $\mu$ and $\nu$ are the roots of $t^2 - 5t + 6 = (t-2)(t-3)$, so the remaining eigenvalues are $2$ and $3$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q42.py` checks the sum and product.
