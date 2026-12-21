---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q091"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 91
question_label: "5.1 Exercise 26"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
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

The eigenvectors that we have been studying are sometimes called right eigenvectors to distinguish them from left eigenvectors, which are $n \times 1$ column matrices $\mathbf{x}$ that satisfy the equation $\mathbf{x}^{T}A = \mu\mathbf{x}^{T}$ for some scalar $\mu$. For a given matrix $A$, how are the right eigenvectors and their corresponding eigenvalues related to the left eigenvectors and their corresponding eigenvalues?

## Hint

Transpose the defining equation $\mathbf{x}^{T}A = \mu\mathbf{x}^{T}$ and compare with $A^{T}\mathbf{x} = \mu\mathbf{x}$. Then recall that $A$ and $A^{T}$ have the same characteristic polynomial.

## Solution

Transposing $\mathbf{x}^{T}A = \mu\mathbf{x}^{T}$ gives

$$A^{T}\mathbf{x} = \mu\mathbf{x}.$$

So the left eigenvectors of $A$ with eigenvalue $\mu$ are exactly the right eigenvectors of $A^{T}$ with eigenvalue $\mu$.

Moreover, $\det(\lambda I - A) = \det\left((\lambda I - A)^{T}\right) = \det(\lambda I - A^{T})$, so $A$ and $A^{T}$ have the same characteristic polynomial and therefore the same eigenvalues. Hence the set of eigenvalues attached to the left eigenvectors equals the set of eigenvalues attached to the right eigenvectors. The eigenvectors themselves are generally different, although for a symmetric matrix ($A = A^{T}$) the left and right eigenvectors coincide.
