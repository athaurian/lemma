---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q15.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : P_2 \to P_2$ be defined by

$$T(a_0 + a_1x + a_2x^2) = (5a_0 + 6a_1 + 2a_2) - (a_1 + 8a_2)x + (a_0 - 2a_2)x^2.$$

(a) Find the eigenvalues of $T$.

(b) Find bases for the eigenspaces of $T$.

## Hint

Use the standard basis $\{1, x, x^2\}$ to write the matrix of $T$, then solve the characteristic equation and the systems $(\lambda I - A)x = 0$.

## Solution

Relative to $B = \{1, x, x^2\}$,

$$[T]_B = \begin{bmatrix} 5 & 6 & 2 \\ 0 & -1 & -8 \\ 1 & 0 & -2 \end{bmatrix}.$$

(a) The characteristic polynomial is

$$\det(\lambda I - [T]_B) = (\lambda - 3)^2(\lambda + 4),$$

so the eigenvalues are $\lambda = 3$ (algebraic multiplicity 2) and $\lambda = -4$.

(b) For $\lambda = 3$, the system $(3I - A)x = 0$ reduces to $x_1 = 5x_3$ and $x_2 = -2x_3$, giving the eigenspace $\{(5, -2, 1)t\}$, that is, a basis is $\{5 - 2x + x^2\}$.

For $\lambda = -4$, the system $(-4I - A)x = 0$ gives $x_1 = -2x_3$ and $x_2 = \frac{8}{3}x_3$, so a basis is $\{-6 + 8x + 3x^2\}$ (taking $x_3 = 3$).
