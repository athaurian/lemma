---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q131.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

12. Use the power method with Euclidean scaling to approximate the dominant eigenvalue and a corresponding eigenvector of $A$. Choose your own starting vector, and stop when the estimated percentage error in the eigenvalue approximation is less than $0.1\%$.

(a) $\begin{bmatrix} 1 & 3 & 3 \\ 3 & 4 & -1 \\ 3 & -1 & 10 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & 0 & 1 & 1 \\ 0 & 2 & -1 & 1 \\ -1 & 4 & 1 & 1 \\ 1 & 1 & 1 & 8 \end{bmatrix}$

## Hint

Start with $x_0 = (1,1,\ldots,1)$ normalized, iterate $x_k = \frac{Ax_{k-1}}{\|Ax_{k-1}\|}$, and stop when $\frac{|\lambda^{(k)} - \lambda^{(k-1)}|}{|\lambda^{(k)}|} < 0.001$.

## Solution

Take $x_0$ to be the normalized vector of all ones.

(a) The Rayleigh quotients are approximately $9.8035 \to 10.5450 \to 10.8025 \to 10.8793 \to 10.9011 \to 10.9072$. The estimated percentage error at $k = 6$ is about $0.056\% < 0.1\%$, so the process stops at

$$\lambda \approx 10.907, \qquad x_6 \approx (0.2957, 0.0041, 0.9553).$$

(b) The Rayleigh quotients are approximately $7.9245, 8.4013, 8.4563, 8.4668, 8.4667$. The estimated percentage error at $k = 5$ is about $0.001\% < 0.1\%$, so

$$\lambda \approx 8.4667, \qquad x_5 \approx (0.1520, 0.1231, 0.1735, 0.9652).$$
