---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.5 (Data Compression Using Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 32
question_label: "9.5 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "true"
  - "true"
  - "false"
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

TF. In parts (a)–(c) determine whether the statement is true or false, and justify your answer. Assume that $U_1\Sigma_1V_1^T$ is a reduced singular value decomposition of an $m \times n$ matrix of rank $k$.

a. $U_1$ has size $m \times k$.

b. $\Sigma_1$ has size $k \times k$.

c. $V_1$ has size $k \times n$.

## Hint

Recall the shapes in $A = U_1\Sigma_1V_1^T$: the product is $m \times n$, the middle factor is the invertible $k \times k$ diagonal block, and the columns of $U_1$ and $V_1$ are the left and right singular vectors.

## Solution

**a. True.** $U_1$ holds the $k$ left singular vectors, each of length $m$, so it is $m \times k$.

**b. True.** $\Sigma_1$ holds the $k$ nonzero singular values on its diagonal, so it is $k \times k$ (and invertible).

**c. False.** $V_1^T$ is $k \times n$ because its rows are the right singular vectors transposed, each of length $n$. Hence $V_1$ is $n \times k$, not $k \times n$.

## Rubric Notes

Official answers (Answers to Exercises, p. A41): a. True b. True c. False
