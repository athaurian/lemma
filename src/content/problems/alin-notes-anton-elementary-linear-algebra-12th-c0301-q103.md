---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 103
question_label: "5.1 Exercise 38"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Prove that if $A$ is a square matrix, then $A$ and $A^{T}$ have the same eigenvalues. [Hint: Look at the characteristic equation $\det(\lambda I - A) = 0$.]

b. Show that $A$ and $A^{T}$ need not have the same eigenspaces. [Hint: Use the result in Exercise 30 to find a $2 \times 2$ matrix for which $A$ and $A^{T}$ have different eigenspaces.]

## Hint

For (a) use $\det(M) = \det(M^{T})$ with $M = \lambda I - A$. For (b) try a small nonsymmetric $2 \times 2$ matrix.

## Solution

**a.** Since $(\lambda I - A)^{T} = \lambda I - A^{T}$ and a matrix has the same determinant as its transpose,

$$\det(\lambda I - A) = \det\left((\lambda I - A)^{T}\right) = \det(\lambda I - A^{T}).$$

So $A$ and $A^{T}$ have the same characteristic polynomial, hence the same eigenvalues.

**b.** Let

$$A = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}, \quad A^{T} = \begin{bmatrix} 1 & 0 \\ 1 & 2 \end{bmatrix}.$$

Both have eigenvalues $1$ and $2$. For $\lambda = 1$:

$$I - A = \begin{bmatrix} 0 & -1 \\ 0 & -1 \end{bmatrix} \Rightarrow \text{eigenspace of } A = \operatorname{span}\{(1, 0)\},$$

$$I - A^{T} = \begin{bmatrix} 0 & 0 \\ -1 & 1 \end{bmatrix} \Rightarrow \text{eigenspace of } A^{T} = \operatorname{span}\{(1, 1)\}.$$

The eigenspaces differ (they are even interchanged between the two eigenvalues), so $A$ and $A^{T}$ need not have the same eigenspaces. This is consistent with Exercise 26: the eigenvectors of $A^{T}$ are the left eigenvectors of $A$.
