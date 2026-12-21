---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q200"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 200
question_label: "5.4 Exercise 12"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 342 / book p. 328)"
rubric_files: []
references:
  - kind: other
    label: "Equation (11)"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 341
    excerpt: '$y_1 = c_1 e^{2x} - \frac{1}{4} c_2 e^{-3x}$, $y_2 = c_1 e^{2x} + c_2 e^{-3x}$'
has_diagram: false
has_illegible: false
---

## Problem

12. a. By rewriting (11) in matrix form, show that the solution of the system in Example 2 can be expressed as
$$y = c_1 e^{2x}\begin{bmatrix} 1 \\ 1 \end{bmatrix} + c_2 e^{-3x}\begin{bmatrix} -1/4 \\ 1 \end{bmatrix}$$
This is called the general solution of the system.

b. Note that in part (a), the vector in the first term is an eigenvector corresponding to the eigenvalue $\lambda_1 = 2$, and the vector in the second term is an eigenvector corresponding to the eigenvalue $\lambda_2 = -3$. This is a special case of the following general result:

> **Theorem.** If the coefficient matrix $A$ of the system $y' = Ay$ is diagonalizable, then the general solution of the system can be expressed as
> $$y = c_1 e^{\lambda_1 x} x_1 + c_2 e^{\lambda_2 x} x_2 + \cdots + c_n e^{\lambda_n x} x_n$$
> where $\lambda_1, \lambda_2, \ldots, \lambda_n$ are the eigenvalues of $A$, and $x_i$ is an eigenvector of $A$ corresponding to $\lambda_i$.

## Hint

Collect the terms with the same exponential in (11) to read off the two eigenvectors.

## Solution

a. Equation (11) is
$$y_1 = c_1 e^{2x} - \frac{1}{4}c_2 e^{-3x}, \qquad y_2 = c_1 e^{2x} + c_2 e^{-3x}.$$
In matrix form,
$$\begin{bmatrix} y_1 \\ y_2 \end{bmatrix} = c_1 e^{2x}\begin{bmatrix} 1 \\ 1 \end{bmatrix} + c_2 e^{-3x}\begin{bmatrix} -1/4 \\ 1 \end{bmatrix},$$
which is the stated general solution.

b. The coefficient vectors are eigenvectors of the coefficient matrix
$$A = \begin{bmatrix} 1 & 1 \\ 4 & -2 \end{bmatrix}:$$
$$A\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 \\ 2 \end{bmatrix} = 2\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \qquad A\begin{bmatrix} -1/4 \\ 1 \end{bmatrix} = \begin{bmatrix} 3/4 \\ -3 \end{bmatrix} = -3\begin{bmatrix} -1/4 \\ 1 \end{bmatrix}.$$
So the first vector corresponds to $\lambda_1 = 2$ and the second to $\lambda_2 = -3$.

The theorem is the general form of this pattern: when $A = PDP^{-1}$ with $D = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$ and $P = [x_1 \mid \cdots \mid x_n]$, the substitution $y = Pu$ turns $y' = Ay$ into $u' = Du$, whose solution is $u_i = c_i e^{\lambda_i x}$. Then $y = Pu = \sum_i c_i e^{\lambda_i x} x_i$.
