---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 37
question_label: "5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q37.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ and $\mathbf{x}_0 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$.

**a.** Identify the dominant eigenvalue of $A$ and then find the corresponding dominant unit eigenvector $\mathbf{v}$ with positive entries.

**b.** Apply the power method with Euclidean scaling to $A$ and $\mathbf{x}_0$, stopping at $\mathbf{x}_5$. Compare your value of $\mathbf{x}_5$ to the eigenvector $\mathbf{v}$ found in part (a).

**c.** Apply the power method with maximum entry scaling to $A$ and $\mathbf{x}_0$, stopping at $\mathbf{x}_5$. Compare your result with the eigenvector $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$.

## Hint

For a symmetric matrix with positive entries the dominant eigenvalue is the largest one. Euclidean scaling divides by $\|\mathbf{x}\|$, and maximum entry scaling divides by the entry of largest absolute value.

## Solution

**a.** The characteristic polynomial is $(2-\lambda)^2 - 1 = (\lambda - 3)(\lambda - 1)$, so the eigenvalues are $3$ and $1$. The dominant eigenvalue is $\lambda_1 = 3$. Solving $(A - 3I)\mathbf{v} = \mathbf{0}$ gives $-x + y = 0$, so the unit eigenvector with positive entries is
$$
\mathbf{v} = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix} \approx \begin{bmatrix} 0.7071 \\ 0.7071 \end{bmatrix}.
$$

**b.** With Euclidean scaling, $\mathbf{x}_{k+1} = A\mathbf{x}_k/\|A\mathbf{x}_k\|$:

| $k$ | $\mathbf{x}_k$ |
| --- | --- |
| 1 | $(0.8944, 0.4472)$ |
| 2 | $(0.7809, 0.6247)$ |
| 3 | $(0.7328, 0.6805)$ |
| 4 | $(0.7158, 0.6983)$ |
| 5 | $(0.7100, 0.7042)$ |

The vector $\mathbf{x}_5 \approx (0.7100, 0.7042)$ is close to $\mathbf{v} \approx (0.7071, 0.7071)$, and the entries of both are positive.

**c.** With maximum entry scaling, divide each $A\mathbf{x}_k$ by its largest entry:

| $k$ | $\mathbf{x}_k$ |
| --- | --- |
| 1 | $(1, 0.5000)$ |
| 2 | $(1, 0.8000)$ |
| 3 | $(1, 0.9286)$ |
| 4 | $(1, 0.9756)$ |
| 5 | $(1, 0.9918)$ |

Here $\mathbf{x}_5 \approx (1, 0.9918)$ approaches the eigenvector $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ for $\lambda = 3$, with entries in the ratio $0.9918 \to 1$.
