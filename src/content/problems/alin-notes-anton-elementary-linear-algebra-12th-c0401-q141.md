---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 141
question_label: "7.3 Exercise 25"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q141.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, show that the matrix $A$ is positive definite first by using Theorem 7.3.2 and then by using Theorem 7.3.4.

25. a. $A = \begin{bmatrix} 5 & -2 \\ -2 & 5 \end{bmatrix}$

b. $A = \begin{bmatrix} 2 & -1 & 0 \\ -1 & 2 & 0 \\ 0 & 0 & 5 \end{bmatrix}$

## Hint

Positive definiteness can be checked from the eigenvalues (Theorem 7.3.2) or from the leading principal minors (Theorem 7.3.4). Carry out the eigenvalue check first, then the minor check.

## Solution

**a.** The characteristic polynomial is $(5 - \lambda)^2 - 4$, so the eigenvalues are $3$ and $7$. Both are positive, which proves positive definiteness by Theorem 7.3.2. The leading principal minors are $\Delta_1 = 5$ and $\Delta_2 = 25 - 4 = 21$. Both are positive, which proves positive definiteness by Theorem 7.3.4.

**b.** The upper $2 \times 2$ block has eigenvalues $1$ and $3$, and the remaining diagonal entry is $5$, so the eigenvalues are $1$, $3$, $5$, all positive (Theorem 7.3.2). The leading principal minors are
$$\Delta_1 = 2, \qquad \Delta_2 = 4 - 1 = 3, \qquad \Delta_3 = 5\Delta_2 = 15,$$
all positive (Theorem 7.3.4).
