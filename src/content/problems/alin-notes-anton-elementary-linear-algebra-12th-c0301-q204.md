---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q204"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 204
question_label: "5.4 Exercise 16"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 342 / book p. 328)"
rubric_files: []
references:
  - kind: theorem
    label: "Theorem in Exercise 12"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q200"
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs

16. Prove the theorem in Exercise 12 by tracing through the four-step procedure preceding Example 2 with
$$D = \begin{bmatrix} \lambda_1 & 0 & \cdots & 0 \\ 0 & \lambda_2 & \cdots & 0 \\ \vdots & \vdots & & \vdots \\ 0 & 0 & \cdots & \lambda_n \end{bmatrix} \quad \text{and} \quad P = \begin{bmatrix} x_1 \mid x_2 \mid \cdots \mid x_n \end{bmatrix}$$

## Hint

The procedure builds $P$ from eigenvectors and $D$ from eigenvalues, then substitutes $y = Pu$ to solve the decoupled system $u' = Du$.

## Solution

The theorem to prove: if $A$ is diagonalizable, then the general solution of $y' = Ay$ is
$$y = c_1 e^{\lambda_1 x} x_1 + c_2 e^{\lambda_2 x} x_2 + \cdots + c_n e^{\lambda_n x} x_n,$$
where $\lambda_1, \ldots, \lambda_n$ are the eigenvalues of $A$ and $x_i$ is an eigenvector corresponding to $\lambda_i$.

Follow the four steps of the procedure.

1. Find the eigenvalues $\lambda_1, \ldots, \lambda_n$ of $A$ and a basis of eigenvectors $x_1, \ldots, x_n$ for the corresponding eigenspaces. This is possible with $n$ eigenvectors exactly because $A$ is diagonalizable.

2. Form the matrices $P$ and $D$.
$$P = \begin{bmatrix} x_1 \mid x_2 \mid \cdots \mid x_n \end{bmatrix}, \qquad D = \begin{bmatrix} \lambda_1 & 0 & \cdots & 0 \\ 0 & \lambda_2 & \cdots & 0 \\ \vdots & \vdots & & \vdots \\ 0 & 0 & \cdots & \lambda_n \end{bmatrix}.$$
Because the columns of $P$ are $n$ linearly independent eigenvectors, $P$ is invertible, and $AP = PD$, that is, $D = P^{-1}AP$.

3. Substitute $y = Pu$ into $y' = Ay$. Since $y' = Pu'$,
$$Pu' = APu = PD u,$$
and multiplying on the left by $P^{-1}$ gives
$$u' = Du.$$
This system is decoupled: $u_i' = \lambda_i u_i$ for each $i$.

4. Solve the decoupled system: $u_i = c_i e^{\lambda_i x}$. Then
$$y = Pu = \sum_{i=1}^{n} c_i e^{\lambda_i x} x_i,$$
which is exactly the theorem's formula. Since $P$ is invertible, every choice of the constants $c_i$ gives a solution, so this is the general solution.
