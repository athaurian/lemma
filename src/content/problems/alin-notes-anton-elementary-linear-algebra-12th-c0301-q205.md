---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q205"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 205
question_label: "5.4 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: ["true", "false", "true", "true", "false"]
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF pp. 342-343 / book pp. 328-329)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

a. Every system of differential equations $y' = Ay$ has a solution.

b. If $x' = Ax$ and $y' = Ay$, then $x = y$.

c. If $x' = Ax$ and $y' = Ay$, then $(cx + dy)' = A(cx + dy)$ for all scalars $c$ and $d$.

d. If $A$ is a square matrix with distinct real eigenvalues, then it is possible to solve $x' = Ax$ by diagonalization.

e. If $A$ and $P$ are similar matrices, then $y' = Ay$ and $u' = Pu$ have the same solutions.

## Hint

For a statement that claims something must be true, look for a counterexample. For a statement about all solutions, check whether different initial conditions give different solutions.

## Solution

a. True. The zero function $y(t) = 0$ satisfies $y' = 0 = A0$ for every matrix $A$. The solution with initial value $y(0) = y_0$ is $y(t) = e^{At}y_0$, so a solution exists for every initial vector.

b. False. Different initial conditions give different solutions. For example, with $A = I$ both $x(t) = e^{t}\begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $y(t) = e^{t}\begin{bmatrix} 2 \\ 0 \end{bmatrix}$ satisfy the equation, but $x \neq y$.

c. True. By linearity of differentiation and of matrix multiplication,
$$(cx + dy)' = cx' + dy' = cAx + dAy = A(cx + dy).$$

d. True. Distinct real eigenvalues give linearly independent eigenvectors, so $A$ is diagonalizable. With $A = PDP^{-1}$ and $D$ diagonal, the substitution $y = Pu$ turns $y' = Ay$ into $u' = Du$, which is solved componentwise.

e. False. Similar matrices have the same eigenvalues but their systems do not have the same solutions in general. For example,
$$A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}, \qquad P = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}$$
are similar (both have eigenvalues $1$ and $2$ and are diagonalizable). The function $u(t) = e^{2t}\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ satisfies $u' = Pu$ since $Pu = 2e^{2t}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = u'$, but $y(t) = e^{2t}\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ is not a solution of $y' = Ay$, since $Ay = e^{2t}\begin{bmatrix} 1 \\ 2 \end{bmatrix} \neq 2e^{2t}\begin{bmatrix} 1 \\ 1 \end{bmatrix}$.
