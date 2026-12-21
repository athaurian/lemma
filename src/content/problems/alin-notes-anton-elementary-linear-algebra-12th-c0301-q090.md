---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q090"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 90
question_label: "5.1 Exercise 25"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q090.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the characteristic polynomial of some matrix $A$ is found to be $p(\lambda) = (\lambda - 1)(\lambda - 3)^{2}(\lambda - 4)^{3}$. In each part, answer the question and explain your reasoning.

a. What is the size of $A$?

b. Is $A$ invertible?

c. How many eigenspaces does $A$ have?

## Hint

The degree of the characteristic polynomial equals the size of the matrix, and its roots are the eigenvalues. A matrix is invertible exactly when $0$ is not an eigenvalue.

## Solution

**a.** The characteristic polynomial has degree $1 + 2 + 3 = 6$, and the characteristic polynomial of an $n \times n$ matrix has degree $n$. So $A$ is $6 \times 6$.

**b.** None of the eigenvalues of $A$ (the roots of $p(\lambda)$) equals $0$. Equivalently,

$$p(0) = (-1)(-3)^{2}(-4)^{3} = 576 \neq 0,$$

and for a $6 \times 6$ matrix $p(0) = \det(-A) = \det(A)$. So $\det(A) = 576 \neq 0$ and $A$ is invertible.

**c.** Each distinct eigenvalue determines exactly one eigenspace, and the distinct eigenvalues are $1$, $3$, $4$. So $A$ has three eigenspaces (of dimensions $1$, at most $2$, and at most $3$ respectively).
