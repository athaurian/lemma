---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q089"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 89
question_label: "5.1 Exercise 24"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q089.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $\det(A)$ given that $A$ has $p(\lambda)$ as its characteristic polynomial.

a. $p(\lambda) = \lambda^{3} - 2\lambda^{2} + \lambda + 5$

b. $p(\lambda) = \lambda^{4} - \lambda^{3} + 7$

[Hint: See the proof of Theorem 5.1.4.]

## Hint

Use $p(\lambda) = \det(\lambda I - A)$ and evaluate at $\lambda = 0$, where $\det(-A) = (-1)^{n}\det(A)$ for an $n \times n$ matrix.

## Solution

By definition $p(\lambda) = \det(\lambda I - A)$. Setting $\lambda = 0$,

$$p(0) = \det(-A) = (-1)^{n}\det(A),$$

where $n$ is the size of $A$. Hence $\det(A) = (-1)^{n}p(0)$.

**a.** Here $n = 3$ and $p(0) = 5$, so

$$\det(A) = (-1)^{3}\cdot 5 = -5.$$

**b.** Here $n = 4$ and $p(0) = 7$, so

$$\det(A) = (-1)^{4}\cdot 7 = 7.$$
