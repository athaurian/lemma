---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q208"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 208
question_label: "6.3 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "false"
  - "false"
  - "true"
  - "true"
  - "false"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

a. Every linearly independent set of vectors in an inner product space is orthogonal.

b. Every orthogonal set of vectors in an inner product space is linearly independent.

c. Every nontrivial subspace of $R^3$ has an orthonormal basis with respect to the Euclidean inner product.

d. Every nonzero finite-dimensional inner product space has an orthonormal basis.

e. $\operatorname{proj}_W x$ is orthogonal to every vector of $W$.

f. If $A$ is an $n \times n$ matrix with a nonzero determinant, then $A$ has a QR-decomposition.

## Hint

Test each statement with the simplest examples, and recall that orthogonal sets are linearly independent only when no vector is zero.

## Solution

a. False. In $R^2$, the independent set $\{(1,0),(1,1)\}$ is not orthogonal.

b. False. An orthogonal set containing the zero vector is not linearly independent, for example $\{(0,0),(1,0)\}$.

c. True. Any nontrivial subspace has a basis, which Gram–Schmidt turns into an orthonormal basis.

d. True. Theorem 6.3.5.

e. False. $\operatorname{proj}_W x$ lies in $W$, so it is generally not orthogonal to the vectors of $W$ (it is orthogonal only when it is zero). It is $x-\operatorname{proj}_W x$ that is orthogonal to $W$.

f. True. A nonzero determinant means the columns are linearly independent, so Theorem 6.3.7 gives a QR-decomposition.
