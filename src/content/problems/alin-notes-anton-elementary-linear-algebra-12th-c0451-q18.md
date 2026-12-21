---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 18
question_label: "7.5 Exercise 18"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q18.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–18, find a unitary matrix $P$ that diagonalizes the Hermitian matrix $A$, and determine $P^{-1}AP$.
$$A = \begin{bmatrix} 2 & \frac{1}{\sqrt{2}}i & -\frac{1}{\sqrt{2}}i \\ -\frac{1}{\sqrt{2}}i & 2 & 0 \\ \frac{1}{\sqrt{2}}i & 0 & 2 \end{bmatrix}$$

## Hint

Write $A = 2I + B$. The eigenvalues of $A$ are $2$ plus those of $B$, and $B$ has trace $0$.

## Solution

Let $B = A - 2I = \begin{bmatrix} 0 & \frac{i}{\sqrt2} & -\frac{i}{\sqrt2} \\ -\frac{i}{\sqrt2} & 0 & 0 \\ \frac{i}{\sqrt2} & 0 & 0 \end{bmatrix}$. Its eigenvalues are $0$, $1$, $-1$ (the trace is $0$ and $B^{2} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \frac12 & -\frac12 \\ 0 & -\frac12 & \frac12 \end{bmatrix}$ has eigenvalues $1, 1, 0$), so the eigenvalues of $A$ are $3$, $1$, $2$.

For $\lambda = 3$: $(A-3I)\mathbf{v} = 0$ gives $\mathbf{v} = (1, -\frac{i}{\sqrt2}, \frac{i}{\sqrt2})$ with norm $\sqrt2$.
For $\lambda = 1$: $\mathbf{v} = (1, \frac{i}{\sqrt2}, -\frac{i}{\sqrt2})$ with norm $\sqrt2$.
For $\lambda = 2$: $\mathbf{v} = (0, 1, 1)$ with norm $\sqrt2$.

Thus
$$P = \begin{bmatrix} \frac{1}{\sqrt2} & \frac{1}{\sqrt2} & 0 \\ -\frac{i}{2} & \frac{i}{2} & \frac{1}{\sqrt2} \\ \frac{i}{2} & -\frac{i}{2} & \frac{1}{\sqrt2} \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}.$$
