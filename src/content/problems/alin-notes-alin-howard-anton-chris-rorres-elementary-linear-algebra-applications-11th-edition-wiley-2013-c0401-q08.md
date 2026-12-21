---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex64"
question_number: 33
question_label: "TF"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["True","False","True","True","False","True","False","True"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 401 / book p. 387)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(h) determine whether the statement is true or false, and justify your answer.

(a) If $A$ is an $m \times n$ matrix, then $A^TA$ is a square matrix.

(b) If $A^TA$ is invertible, then $A$ is invertible.

(c) If $A$ is invertible, then $A^TA$ is invertible.

(d) If $A\mathbf{x} = \mathbf{b}$ is a consistent linear system, then $A^TA\mathbf{x} = A^T\mathbf{b}$ is also consistent.

(e) If $A\mathbf{x} = \mathbf{b}$ is an inconsistent linear system, then $A^TA\mathbf{x} = A^T\mathbf{b}$ is also inconsistent.

(f) Every linear system has a least squares solution.

(g) Every linear system has a unique least squares solution.

(h) If $A$ is an $m \times n$ matrix with linearly independent columns and $\mathbf{b}$ is in $R^m$, then $A\mathbf{x} = \mathbf{b}$ has a unique least squares solution.

## Hint

Recall that $A^TA$ is $n \times n$, that the normal equations are always consistent, and that they are uniquely solvable exactly when the columns of $A$ are linearly independent.

## Solution

(a) True. If $A$ is $m \times n$, then $A^TA$ is $n \times n$, hence square.

(b) False. $A$ need not be square. For $A = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ (size $2 \times 1$) we have $A^TA = [1]$, which is invertible, but $A$ has no inverse. (For square $A$ the implication is true since $\det(A^TA) = \det(A)^2$.)

(c) True. If $A$ is invertible then it is square and $\det(A^TA) = \det(A)^2 \neq 0$.

(d) True. An exact solution $\mathbf{x}$ of $A\mathbf{x} = \mathbf{b}$ satisfies $A^TA\mathbf{x} = A^T\mathbf{b}$.

(e) False. The normal equations $A^TA\mathbf{x} = A^T\mathbf{b}$ are always consistent: if $\mathbf{b}_{col}$ is the orthogonal projection of $\mathbf{b}$ on the column space of $A$, then $\mathbf{b}_{col} = A\mathbf{x}$ for some $\mathbf{x}$ and $\mathbf{b} - \mathbf{b}_{col}$ is orthogonal to $\operatorname{col}(A)$, so $A^T(\mathbf{b} - A\mathbf{x}) = 0$.

(f) True. By (e), the normal equations always have a solution, and each such solution is a least squares solution.

(g) False. If $A^TA$ is singular there are infinitely many least squares solutions. For example, with $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\mathbf{b} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$, every vector $(1, t)$ is a least squares solution.

(h) True. Linearly independent columns make $A^TA$ invertible (Theorem 6.4.3), so the normal equations have the unique solution $\mathbf{x} = (A^TA)^{-1}A^T\mathbf{b}$.
