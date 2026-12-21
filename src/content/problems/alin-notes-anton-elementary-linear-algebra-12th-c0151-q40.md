---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 40
question_label: "TF"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["False", "False", "True", "False", "True", "True", "True", "True", "True", "True", "True", "True"]
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(l) determine whether the statement is true or false, and justify your answer.

(a) If $A$ is a $3 \times 3$ matrix, then $\det(2A) = 2\det(A)$.

(b) If $A$ and $B$ are square matrices of the same size such that $\det(A) = \det(B)$, then $\det(A + B) = 2\det(A)$.

(c) If $A$ and $B$ are square matrices of the same size and $A$ is invertible, then $\det(A^{-1}BA) = \det(B)$.

(d) A square matrix $A$ is invertible if and only if $\det(A) = 0$.

(e) The matrix of cofactors of $A$ is precisely $[\operatorname{adj}(A)]^{T}$.

(f) For every $n \times n$ matrix $A$, we have $A \cdot \operatorname{adj}(A) = (\det(A))I_n$.

(g) If $A$ is a square matrix and the linear system $A\mathbf{x} = \mathbf{0}$ has multiple solutions for $\mathbf{x}$, then $\det(A) = 0$.

(h) If $A$ is an $n \times n$ matrix and there exists an $n \times 1$ matrix $\mathbf{b}$ such that the linear system $A\mathbf{x} = \mathbf{b}$ has no solutions, then the reduced row echelon form of $A$ cannot be $I_n$.

(i) If $E$ is an elementary matrix, then $E\mathbf{x} = \mathbf{0}$ has only the trivial solution.

(j) If $A$ is an invertible matrix, then the linear system $A\mathbf{x} = \mathbf{0}$ has only the trivial solution if and only if the linear system $A^{-1}\mathbf{x} = \mathbf{0}$ has only the trivial solution.

(k) If $A$ is invertible, then $\operatorname{adj}(A)$ must also be invertible.

(l) If $A$ has a row of zeros, then so does $\operatorname{adj}(A)$.

## Hint

For a statement with a universal quantifier, look for a small counterexample first. For a biconditional, check each direction separately.

## Solution

(a) False. For a $3 \times 3$ matrix, $\det(2A) = 2^3\det(A) = 8\det(A)$. With $A = I_3$, $\det(2I_3) = 8 \neq 2$.

(b) False. Take $A = B = I_2$. Then $\det(A) = \det(B) = 1$ but $\det(A + B) = \det(2I_2) = 4 \neq 2$.

(c) True. $\det(A^{-1}BA) = \det(A^{-1})\det(B)\det(A) = \frac{1}{\det(A)}\det(B)\det(A) = \det(B)$.

(d) False. A square matrix is invertible if and only if $\det(A) \neq 0$.

(e) True. $\operatorname{adj}(A)$ is defined as the transpose of the cofactor matrix $C$, so $C = [\operatorname{adj}(A)]^{T}$.

(f) True. This is Theorem 2.3.6, $\operatorname{adj}(A)A = \det(A)I_n$, and the product commutes.

(g) True. Multiple solutions mean $A$ is not invertible, and for a square matrix that is equivalent to $\det(A) = 0$.

(h) True. If the reduced row echelon form were $I_n$, then $A$ would be invertible and $A\mathbf{x} = \mathbf{b}$ would have the unique solution $\mathbf{x} = A^{-1}\mathbf{b}$ for every $\mathbf{b}$.

(i) True. Every elementary matrix is invertible (it is the result of applying a reversible row operation to $I$), so $E\mathbf{x} = \mathbf{0}$ implies $\mathbf{x} = E^{-1}\mathbf{0} = \mathbf{0}$.

(j) True. If $A$ is invertible then so is $A^{-1}$, and both systems are equivalent to $\mathbf{x} = \mathbf{0}$.

(k) True. $\operatorname{adj}(A) = \det(A)A^{-1}$ is a nonzero scalar times an invertible matrix, hence invertible.

(l) True for $n \geq 2$. If $\operatorname{rank}(A) \leq n - 2$ then $\operatorname{adj}(A) = 0$. If $\operatorname{rank}(A) = n - 1$ and row $i$ of $A$ is zero, the left null space of $A$ is spanned by $\mathbf{e}_i$, so $\operatorname{adj}(A) = \mathbf{c}\mathbf{e}_i^{T}$ has $n - 1$ zero rows. (For $n = 1$ the statement is degenerate, since $\operatorname{adj}([0]) = [1]$.)
