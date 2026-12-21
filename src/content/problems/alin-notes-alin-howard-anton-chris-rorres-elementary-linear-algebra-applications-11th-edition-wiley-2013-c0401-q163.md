---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 38
question_label: "TF"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["True","False","True","True","False","True","True","True","True","True","True","False"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 443 / book p. 429)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(l) determine whether the statement is true or false, and justify your answer.

(a) If all eigenvalues of a symmetric matrix $A$ are positive, then $A$ is positive definite.

(b) $x_1^2 - x_2^2 + x_3^2 + 4x_1x_2x_3$ is a quadratic form.

(c) $(x_1 - 3x_2)^2$ is a quadratic form.

(d) A positive definite matrix is invertible.

(e) A symmetric matrix is either positive definite, negative definite, or indefinite.

(f) If $A$ is positive definite, then $-A$ is negative definite.

(g) $\mathbf{x} \cdot \mathbf{x}$ is a quadratic form for all $\mathbf{x}$ in $R^n$.

(h) If $A$ is symmetric and invertible, and if $\mathbf{x}^TA\mathbf{x}$ is a positive definite quadratic form, then $\mathbf{x}^TA^{-1}\mathbf{x}$ is also a positive definite quadratic form.

(i) If $A$ is symmetric and has only positive eigenvalues, then $\mathbf{x}^TA\mathbf{x}$ is a positive definite quadratic form.

(j) If $A$ is a $2 \times 2$ symmetric matrix with positive entries and $\det(A) > 0$, then $A$ is positive definite.

(k) If $A$ is symmetric, and if the quadratic form $\mathbf{x}^TA\mathbf{x}$ has no cross product terms, then $A$ must be a diagonal matrix.

(l) If $\mathbf{x}^TA\mathbf{x}$ is a positive definite quadratic form in two variables and $c \neq 0$, then the graph of the equation $\mathbf{x}^TA\mathbf{x} = c$ is an ellipse.

## Hint

Recall that a quadratic form has only terms of degree two, that positive definiteness is a statement about eigenvalues, and that $\mathbf{x}^TA\mathbf{x} = c$ with $c < 0$ may have no graph.

## Solution

(a) True. This is Theorem 7.3.2(a).

(b) False. The term $4x_1x_2x_3$ has degree three, so the expression is not a quadratic form.

(c) True. $(x_1 - 3x_2)^2 = x_1^2 - 6x_1x_2 + 9x_2^2$ is a quadratic form with matrix $\begin{bmatrix} 1 & -3 \\ -3 & 9 \end{bmatrix}$.

(d) True. A positive definite matrix has all eigenvalues positive, hence nonzero determinant, so it is invertible.

(e) False. For example $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ is positive semidefinite, which is none of the three.

(f) True. The eigenvalues of $-A$ are the negatives of those of $A$, so they are all negative.

(g) True. $\mathbf{x}\cdot\mathbf{x} = \mathbf{x}^T I \mathbf{x}$.

(h) True. If $A$ is symmetric and positive definite with eigenvalues $\lambda_i > 0$, then $A^{-1}$ is symmetric with eigenvalues $1/\lambda_i > 0$, so it is positive definite too.

(i) True. This is Theorem 7.3.2(a).

(j) True. The first principal minor is $a_{11} > 0$ because the entries are positive, and the second is $\det A > 0$, so $A$ is positive definite by Theorem 7.3.4(a).

(k) True. For symmetric $A$ the coefficient of $x_ix_j$ ($i \neq j$) is $2a_{ij}$, so no cross product terms forces $a_{ij} = 0$ for $i \neq j$.

(l) False. If $c < 0$, then $\mathbf{x}^TA\mathbf{x} = c$ has no graph, since the left side is positive for $\mathbf{x} \neq \mathbf{0}$ and zero at $\mathbf{0}$.
