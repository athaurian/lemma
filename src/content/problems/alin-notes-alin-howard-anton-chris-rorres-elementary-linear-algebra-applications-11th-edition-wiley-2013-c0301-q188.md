---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 17
question_label: "TF"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "true-false"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 345 / book p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(a) Every system of differential equations $\mathbf{y}' = A\mathbf{y}$ has a solution.

(b) If $\mathbf{x}' = A\mathbf{x}$ and $\mathbf{y}' = A\mathbf{y}$, then $\mathbf{x} = \mathbf{y}$.

(c) If $\mathbf{x}' = A\mathbf{x}$ and $\mathbf{y}' = A\mathbf{y}$, then $(c\mathbf{x} + d\mathbf{y})' = A(c\mathbf{x} + d\mathbf{y})$ for all scalars $c$ and $d$.

(d) If $A$ is a square matrix with distinct real eigenvalues, then it is possible to solve $\mathbf{x}' = A\mathbf{x}$ by diagonalization.

(e) If $A$ and $P$ are similar matrices, then $\mathbf{y}' = A\mathbf{y}$ and $\mathbf{u}' = P\mathbf{u}$ have the same solutions.

## Hint

For each statement ask whether it follows from linearity and from the eigenvalue structure of the coefficient matrix, and prove or find a counterexample.

## Solution

(a) True. For a constant matrix $A$, the function $\mathbf{y}(x) = e^{Ax}\mathbf{y}_0$ exists for every $x$ and satisfies $\mathbf{y}' = A\mathbf{y}$ with $\mathbf{y}(0) = \mathbf{y}_0$. When $A$ is diagonalizable it is a combination of terms $e^{\lambda x}\mathbf{p}$, and in general the matrix exponential is defined for every matrix $A$.

(b) False. Two solutions of the same system with different initial conditions need not be equal. For $A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$, both $\mathbf{x} = \begin{bmatrix} e^{x} \\ 0 \end{bmatrix}$ and $\mathbf{y} = \begin{bmatrix} 0 \\ e^{2x} \end{bmatrix}$ solve $\mathbf{z}' = A\mathbf{z}$, but $\mathbf{x} \ne \mathbf{y}$.

(c) True. By linearity of the derivative and of matrix multiplication,
$$(c\mathbf{x} + d\mathbf{y})' = c\mathbf{x}' + d\mathbf{y}' = cA\mathbf{x} + dA\mathbf{y} = A(c\mathbf{x} + d\mathbf{y}).$$
So the solution set of $\mathbf{y}' = A\mathbf{y}$ is closed under linear combinations.

(d) True. Eigenvectors corresponding to distinct eigenvalues are linearly independent, so $A$ has $n$ linearly independent eigenvectors and $P = [\mathbf{x}_1 | \cdots | \mathbf{x}_n]$ is invertible. Then $P^{-1}AP = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)$, so the system can be solved by diagonalization.

(e) False. Similarity means $P = S^{-1}AS$ for some invertible $S$, and the solutions correspond through $\mathbf{u} = S^{-1}\mathbf{y}$ rather than being equal. For example $A = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$ and $P = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$ are similar, but $\mathbf{y} = \begin{bmatrix} e^{x} \\ 0 \end{bmatrix}$ solves $\mathbf{y}' = A\mathbf{y}$ and does not solve $\mathbf{u}' = P\mathbf{u}$, whose first component must satisfy $u_1' = 2u_1$.