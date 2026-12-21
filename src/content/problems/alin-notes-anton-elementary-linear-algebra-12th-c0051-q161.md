---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q161"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 25
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) It is impossible for a system of linear equations to have exactly two solutions.

(b) If $A$ is a square matrix, and if the linear system $Ax=b$ has a unique solution, then the linear system $Ax=c$ also must have a unique solution.

(c) If $A$ and $B$ are $n\times n$ matrices such that $AB=I_n$, then $BA=I_n$.

(d) If $A$ and $B$ are row equivalent matrices, then the linear systems $Ax=0$ and $Bx=0$ have the same solution set.

(e) Let $A$ be an $n\times n$ matrix and $S$ is an $n\times n$ invertible matrix. If $x$ is a solution to the system $(S^{-1}AS)x=b$, then $Sx$ is a solution to the system $Ay=Sb$.

(f) Let $A$ be an $n\times n$ matrix. The linear system $Ax=4x$ has a unique solution if and only if $A-4I$ is an invertible matrix.

(g) Let $A$ and $B$ be $n\times n$ matrices. If $A$ or $B$ (or both) are not invertible, then neither is $AB$.

## Hint

Reason with the equivalences of Theorem 1.6.4 and the product rules of Theorems 1.6.3 and 1.6.5, and test doubtful claims on small matrices.

## Solution

(a) True. If a system had exactly two solutions $x_1$ and $x_2$, then $x_1+t(x_2-x_1)$ would be a solution for every scalar $t$, so the system would have infinitely many solutions. Theorem 1.6.1 allows only zero, one, or infinitely many solutions.

(b) True. Since $A$ is square and $Ax=b$ has a unique solution, $A$ is invertible (Theorem 1.6.4). Then $Ax=c$ has the unique solution $x=A^{-1}c$ for every $c$.

(c) True. By part (b) of Theorem 1.6.3, $AB=I_n$ gives $B=A^{-1}$, hence $BA=A^{-1}A=I_n$.

(d) True. Row equivalent matrices are related by elementary row operations, and these do not change the solution set of a linear system. So $Ax=0$ and $Bx=0$ have the same solution set.

(e) True. Multiplying $(S^{-1}AS)x=b$ on the left by $S$ gives $A(Sx)=Sb$, so $y=Sx$ is a solution of $Ay=Sb$.

(f) True. $Ax=4x$ is equivalent to $(A-4I)x=0$. By Theorem 1.6.4 this homogeneous system has a unique solution, the trivial one, if and only if $A-4I$ is invertible.

(g) True. If $AB$ were invertible, then Theorem 1.6.5 would make both $A$ and $B$ invertible, contrary to the assumption. Hence $AB$ is not invertible.
