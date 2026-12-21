---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q126.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

Let

$$A = \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}, \quad x_0 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}.$$

(a) Use the power method with maximum entry scaling to approximate a dominant eigenvector of $A$. Start with $x_0$, round off all computations to three decimal places, and stop after three iterations.

(b) Use the result in part (a) and the Rayleigh quotient to approximate the dominant eigenvalue of $A$.

(c) Find the exact values of the eigenvector and eigenvalue approximated in parts (a) and (b).

(d) Find the percentage error in the approximation of the dominant eigenvalue.

## Hint

The exact eigenvalues are $1$ and $3$, so the dominant eigenvalue is $3$ with eigenvector $(1, -1)$.

## Solution

(a) With maximum entry scaling and three-decimal rounding:

$$x_0 = (1, 0), \quad Ax_0 = (2, -1) \implies x_1 = (1, -0.5),$$
$$Ax_1 = (2.5, -2) \implies x_2 = (1, -0.8),$$
$$Ax_2 = (2.8, -2.6) \implies x_3 = (1, -0.929).$$

(b) The Rayleigh quotient of $x_3$:

$$\lambda \approx \frac{Ax_3 \cdot x_3}{x_3 \cdot x_3} = \frac{2.929 \cdot 1 + (-2.857)(-0.929)}{1 + 0.863} \approx 2.997.$$

(c) The eigenvalues of $A$ are $1$ and $3$. The dominant eigenvalue is $3$, with eigenvector $(1, -1)$ (any nonzero multiple).

(d) The percentage error is

$$\frac{|3 - 2.997|}{3} \times 100\% \approx 0.1\%.
$$
