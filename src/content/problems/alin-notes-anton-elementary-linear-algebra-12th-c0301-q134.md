---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 134
question_label: "5.2 Exercise 28"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}.$$

Show that

a. $A$ is diagonalizable if $(a - d)^2 + 4bc > 0$.
b. $A$ is not diagonalizable if $(a - d)^2 + 4bc < 0$.

[Hint: See Exercise 29 of Section 5.1.]

## Hint

The characteristic polynomial is $\lambda^2 - (a+d)\lambda + (ad - bc)$, and its discriminant is exactly $(a - d)^2 + 4bc$.

## Solution

The characteristic polynomial of $A$ is

$$p(\lambda) = \det(A - \lambda I) = (a - \lambda)(d - \lambda) - bc = \lambda^2 - (a + d)\lambda + (ad - bc).$$

Its discriminant is

$$\Delta = (a + d)^2 - 4(ad - bc) = a^2 + 2ad + d^2 - 4ad + 4bc = (a - d)^2 + 4bc.$$

a. If $\Delta > 0$, then $p$ has two distinct real roots, so $A$ has two distinct real eigenvalues $\lambda_1 \neq \lambda_2$. Choose an eigenvector for each. Eigenvectors belonging to distinct eigenvalues are linearly independent, so $A$ has two linearly independent eigenvectors and is diagonalizable.

b. If $\Delta < 0$, then $p$ has two nonreal complex conjugate roots, so $A$ has no real eigenvalues. A real eigenvector would have a real eigenvalue, so $A$ has no eigenvectors in $\mathbb{R}^2$ at all, and in particular not a basis of eigenvectors. Hence $A$ is not diagonalizable over the real numbers.
