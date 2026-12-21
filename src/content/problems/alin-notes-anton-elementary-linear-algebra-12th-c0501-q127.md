---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q127.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat the directions of Exercise 7 with

$$A = \begin{bmatrix} 2 & 1 & 0 \\ 1 & 2 & 0 \\ 0 & 0 & 10 \end{bmatrix}, \quad x_0 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}.$$

## Hint

The dominant eigenvalue is $10$ with eigenvector $(0, 0, 1)$, so the third component takes over very quickly.

## Solution

(a) With maximum entry scaling and three-decimal rounding:

$$x_0 = (1, 1, 1), \quad Ax_0 = (3, 3, 10) \implies x_1 = (0.3, 0.3, 1),$$
$$Ax_1 = (0.9, 0.9, 10) \implies x_2 = (0.09, 0.09, 1),$$
$$Ax_2 = (0.27, 0.27, 10) \implies x_3 = (0.027, 0.027, 1).$$

(b) Rayleigh quotient of $x_3$:

$$\lambda \approx \frac{Ax_3 \cdot x_3}{x_3 \cdot x_3} = \frac{0.081 \cdot 0.027 + 0.081 \cdot 0.027 + 10 \cdot 1}{0.027^2 + 0.027^2 + 1} \approx \frac{10.0044}{1.00146} \approx 9.9898.$$

(c) The eigenvalues are $3, 1, 10$, so the dominant eigenvalue is $10$ with eigenvector $(0, 0, 1)$.

(d) The percentage error is $\frac{|10 - 9.9898|}{10} \times 100\% \approx 0.1\%$.
