---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 197
question_label: "5.4 Exercise 9"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q197.py"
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

9. Explain how you might use the procedure in Exercise 7 to solve $y''' - 6y'' + 11y' - 6y = 0$. Use that procedure to solve the equation.

## Hint

Introduce $y_1 = y$, $y_2 = y'$, and $y_3 = y''$, solve the resulting $3 \times 3$ system, and read the solution of the original equation off $y_1$.

## Solution

In the procedure of Exercise 7 set
$$y_1 = y, \qquad y_2 = y', \qquad y_3 = y''.$$
Then
$$y_1' = y_2, \qquad y_2' = y_3, \qquad y_3' = y''' = 6y_3 - 11y_2 + 6y_1,$$
so the system is $y' = Ay$ with
$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 6 & -11 & 6 \end{bmatrix}.$$

Its characteristic polynomial is
$$\det(A - \lambda I) = \lambda^3 - 6\lambda^2 + 11\lambda - 6 = (\lambda - 1)(\lambda - 2)(\lambda - 3),$$
so the eigenvalues are $\lambda_1 = 1$, $\lambda_2 = 2$, and $\lambda_3 = 3$.

Solving $(A - \lambda I)x = 0$ for each eigenvalue gives the eigenvectors
$$\lambda = 1: \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}, \qquad \lambda = 2: \begin{bmatrix} 1 \\ 2 \\ 4 \end{bmatrix}, \qquad \lambda = 3: \begin{bmatrix} 1 \\ 3 \\ 9 \end{bmatrix}.$$

Therefore
$$y = y_1 = c_1 e^{x} + c_2 e^{2x} + c_3 e^{3x},$$
and substituting this into $y''' - 6y'' + 11y' - 6y$ gives zero term by term because $r^3 - 6r^2 + 11r - 6 = 0$ for each of $r = 1$, $r = 2$, $r = 3$.
