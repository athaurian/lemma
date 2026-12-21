---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 196
question_label: "5.4 Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q196.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 342 / book p. 328)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 7"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q195"
has_diagram: false
has_illegible: false
---

## Problem

8. Use the procedure in Exercise 7 to solve $y'' + y' - 12y = 0$.

## Hint

Set $y_1 = y$ and $y_2 = y'$, write the equation as a first-order system, and solve it by eigenvalues.

## Solution

Set $y_1 = y$ and $y_2 = y'$. Then $y_1' = y_2$, and from $y'' = 12y - y'$ we get $y_2' = 12y_1 - y_2$. The system is $y' = Ay$ with
$$A = \begin{bmatrix} 0 & 1 \\ 12 & -1 \end{bmatrix}.$$

Its characteristic polynomial is
$$\det(A - \lambda I) = \lambda^2 + \lambda - 12 = (\lambda - 3)(\lambda + 4),$$
so the eigenvalues are $\lambda_1 = 3$ and $\lambda_2 = -4$.

For $\lambda_1 = 3$:
$$(A - 3I)x = \begin{bmatrix} -3 & 1 \\ 12 & -4 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} 1 \\ 3 \end{bmatrix}.$$

For $\lambda_2 = -4$:
$$(A + 4I)x = \begin{bmatrix} 4 & 1 \\ 12 & 3 \end{bmatrix}x = 0 \implies x = \begin{bmatrix} 1 \\ -4 \end{bmatrix}.$$

Therefore
$$y = y_1 = c_1 e^{3x} + c_2 e^{-4x},$$
which is indeed the general solution of $y'' + y' - 12y = 0$.
