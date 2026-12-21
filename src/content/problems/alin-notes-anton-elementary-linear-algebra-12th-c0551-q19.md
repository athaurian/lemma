---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 19
question_label: "9.4 Exercise 19"
points: null
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 599 / book p. A41, Answers to Exercises)"
references:
  - kind: problem
    label: "Exercise 5"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q05"
has_diagram: false
has_illegible: false
---

## Problem

A **polar decomposition** of an $n \times n$ matrix $A$ is a factorization $A = PQ$ in which $P$ is a positive semidefinite $n \times n$ matrix with the same rank as $A$, and $Q$ is an orthogonal $n \times n$ matrix.

**a.** Prove that if $A = U\Sigma V^T$ is the singular value decomposition of $A$, then $A = (U\Sigma U^T)(UV^T)$ is a polar decomposition of $A$.

**b.** Find a polar decomposition of the matrix in Exercise 5.

## Hint

For part (a), check each defining property: $U\Sigma U^T$ is symmetric with nonnegative eigenvalues, $UV^T$ is orthogonal, and the product is $A$. For part (b), reuse the SVD of $A = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$ from Exercise 5.

## Solution

**a.** Let $A$ be $n \times n$ with SVD $A = U\Sigma V^T$, and set
$$
P = U\Sigma U^T, \qquad Q = UV^T.
$$
- $Q$ is orthogonal, being a product of orthogonal matrices: $QQ^T = UV^T V U^T = UU^T = I$.
- $P$ is symmetric: $P^T = U\Sigma^T U^T = U\Sigma U^T = P$, since $\Sigma$ is a square diagonal matrix.
- The eigenvalues of $P$ are the diagonal entries $\sigma_1, \ldots, \sigma_n \ge 0$ of $\Sigma$, so $P$ is positive semidefinite.
- $P$ and $A$ have the same rank because $\operatorname{rank}(P) = \operatorname{rank}(\Sigma) = \operatorname{rank}(A)$.
- Finally, $PQ = U\Sigma U^T U V^T = U\Sigma V^T = A$.

Hence $A = (U\Sigma U^T)(UV^T)$ is a polar decomposition of $A$.

**b.** For $A = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$, Exercise 5 gives $V = I$,
$$
U = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} \sqrt{2} & 0 \\ 0 & \sqrt{2} \end{bmatrix} = \sqrt{2}\,I.
$$
Then
$$
P = U\Sigma U^T = \sqrt{2}\,UU^T = \sqrt{2}\,I = \begin{bmatrix} \sqrt{2} & 0 \\ 0 & \sqrt{2} \end{bmatrix}, \qquad
Q = UV^T = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}.
$$
So
$$
A = \begin{bmatrix} \sqrt{2} & 0 \\ 0 & \sqrt{2} \end{bmatrix}\begin{bmatrix} 1/\sqrt{2} & -1/\sqrt{2} \\ 1/\sqrt{2} & 1/\sqrt{2} \end{bmatrix}.
$$

## Rubric Notes

Official answer to (b) (Answers to Exercises, p. A41):
$A = \begin{bmatrix} \sqrt{2} & 0 \\ 0 & \sqrt{2} \end{bmatrix}\begin{bmatrix} 1/\sqrt{2} & -1/\sqrt{2} \\ 1/\sqrt{2} & 1/\sqrt{2} \end{bmatrix}$
