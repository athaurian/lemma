---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 127
question_label: "5.2 Exercise 21"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q127.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $A^n$ if $n$ is a positive integer and

$$A = \begin{bmatrix} 3 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 3 \end{bmatrix}$$

## Hint

The matrix is symmetric with three distinct eigenvalues, so diagonalize it and raise the diagonal matrix to the $n$-th power.

## Solution

The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} 3 - \lambda & -1 & 0 \\ -1 & 2 - \lambda & -1 \\ 0 & -1 & 3 - \lambda \end{vmatrix} = -(\lambda - 1)(\lambda - 3)(\lambda - 4),$$

so the eigenvalues are $1$, $3$, and $4$. Corresponding eigenvectors are

$$\mathbf{v}_1 = \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}, \qquad \mathbf{v}_2 = \begin{bmatrix} -1 \\ 0 \\ 1 \end{bmatrix}, \qquad \mathbf{v}_3 = \begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix}.$$

With

$$P = \begin{bmatrix} 1 & -1 & 1 \\ 2 & 0 & -1 \\ 1 & 1 & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 4 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} \tfrac{1}{6} & \tfrac{1}{3} & \tfrac{1}{6} \\ -\tfrac{1}{2} & 0 & \tfrac{1}{2} \\ \tfrac{1}{3} & -\tfrac{1}{3} & \tfrac{1}{3} \end{bmatrix},$$

we have $A = PDP^{-1}$, so $A^n = PD^nP^{-1}$ with $D^n = \operatorname{diag}(1, 3^n, 4^n)$. Multiplying out,

$$A^n = \begin{bmatrix} \tfrac{3^n}{2} + \tfrac{4^n}{3} + \tfrac{1}{6} & \tfrac{1}{3} - \tfrac{4^n}{3} & -\tfrac{3^n}{2} + \tfrac{4^n}{3} + \tfrac{1}{6} \\[2pt] \tfrac{1}{3} - \tfrac{4^n}{3} & \tfrac{4^n}{3} + \tfrac{2}{3} & \tfrac{1}{3} - \tfrac{4^n}{3} \\[2pt] -\tfrac{3^n}{2} + \tfrac{4^n}{3} + \tfrac{1}{6} & \tfrac{1}{3} - \tfrac{4^n}{3} & \tfrac{3^n}{2} + \tfrac{4^n}{3} + \tfrac{1}{6} \end{bmatrix}.$$
