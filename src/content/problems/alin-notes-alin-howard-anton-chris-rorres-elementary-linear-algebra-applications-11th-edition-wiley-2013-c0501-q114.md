---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 20
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["False","True","False","False","True","False","True"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 535 / book p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) If $A$ is an $m \times n$ matrix, then $A^TA$ is an $m \times m$ matrix.

(b) If $A$ is an $m \times n$ matrix, then $A^TA$ is a symmetric matrix.

(c) If $A$ is an $m \times n$ matrix, then the eigenvalues of $A^TA$ are positive real numbers.

(d) If $A$ is an $n \times n$ matrix, then $A$ is orthogonally diagonalizable.

(e) If $A$ is an $m \times n$ matrix, then $A^TA$ is orthogonally diagonalizable.

(f) The eigenvalues of $A^TA$ are the singular values of $A$.

(g) Every $m \times n$ matrix has a singular value decomposition.

## Hint

Recall that $A^TA$ is $n \times n$ and symmetric, that its eigenvalues are nonnegative, and that orthogonal diagonalizability is a property of symmetric matrices.

## Solution

(a) False. $A^TA$ is $n \times n$, not $m \times m$.

(b) True. $(A^TA)^T = A^T(A^T)^T = A^TA$.

(c) False. The eigenvalues are nonnegative, but they can be zero. For example $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ gives $A^TA = A$ with eigenvalues $1$ and $0$.

(d) False. A matrix is orthogonally diagonalizable exactly when it is symmetric. For example $A = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$ is not symmetric and has no real eigenvalues.

(e) True. $A^TA$ is symmetric, so it is orthogonally diagonalizable by the spectral theorem.

(f) False. The singular values are the square roots of the eigenvalues of $A^TA$.

(g) True. This is Theorem 9.4.3.
