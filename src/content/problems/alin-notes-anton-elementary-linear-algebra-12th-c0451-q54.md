---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 54
question_label: "Supplementary Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q54.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a matrix $P$ that orthogonally diagonalizes
$$A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$$
and determine the diagonal matrix $D = P^{T}AP$.

## Hint

The first and third coordinates are coupled, and the second coordinate decouples with eigenvalue $1$. Diagonalize the $2 \times 2$ block $\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$.

## Solution

The characteristic polynomial is
$$\det(\lambda I - A) = (\lambda - 1)\left[(\lambda-1)^{2} - 1\right] = (\lambda-1)\lambda(\lambda-2),$$
so the eigenvalues are $2$, $1$, and $0$.

Eigenvectors:
$$\lambda = 2: \ \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \qquad \lambda = 1: \ \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \qquad \lambda = 0: \ \begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix}.$$
Normalizing,
$$P = \begin{bmatrix} \frac{1}{\sqrt2} & 0 & \frac{1}{\sqrt2} \\ 0 & 1 & 0 \\ \frac{1}{\sqrt2} & 0 & -\frac{1}{\sqrt2} \end{bmatrix}, \qquad D = P^{T}AP = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$
