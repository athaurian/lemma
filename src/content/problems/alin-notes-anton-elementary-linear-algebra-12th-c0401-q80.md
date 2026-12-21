---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 80
question_label: "7.1 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "false"
  - "false"
  - "false"
  - "false"
  - "true"
  - "true"
  - "true"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(h) determine whether the statement is true or false, and justify your answer.

a. The matrix $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}$ is orthogonal.

b. The matrix $\begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix}$ is orthogonal.

c. An $m \times n$ matrix $A$ is orthogonal if $A^TA = I$.

d. A square matrix whose columns form an orthogonal set is orthogonal.

e. Every orthogonal matrix is invertible.

f. If $A$ is an orthogonal matrix, then $A^2$ is orthogonal and $(\det A)^2 = 1$.

g. Every eigenvalue of an orthogonal matrix has absolute value $1$.

h. If $A$ is a square matrix and $\|A\mathbf{u}\| = 1$ for all unit vectors $\mathbf{u}$, then $A$ is orthogonal.

## Hint

Recall that a square matrix $A$ is orthogonal when $A^TA = I$, equivalently $A^{-1} = A^T$. For the false statements, produce a counterexample. For the true ones, use $A^TA = I$ and the fact that orthogonal matrices preserve norms.

## Solution

**a. False.** The third column is zero, so $A^TA = \operatorname{diag}(1,1,0) \neq I$. Equivalently, the matrix is singular.

**b. False.** The columns $(1,2)$ and $(-2,1)$ have norm $\sqrt{5}$, not $1$, and
$$\begin{bmatrix} 1 & 2 \\ -2 & 1 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 5 & 0 \\ 0 & 5 \end{bmatrix} \neq I.$$

**c. False.** Orthogonality is defined only for square matrices. For a non-square example, $A = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ is $2 \times 1$ and $A^TA = [1] = I$, but $A$ is not orthogonal.

**d. False.** The columns must be orthonormal, not merely orthogonal. The matrix $\begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$ has orthogonal columns but is not orthogonal.

**e. True.** If $A$ is orthogonal, then $A^TA = I$, so $A$ is invertible with $A^{-1} = A^T$.

**f. True.** If $A^TA = I$, then $(A^2)^T A^2 = A^T A^T A A = A^T(A^TA)A = A^T A = I$, so $A^2$ is orthogonal. Also $(\det A)^2 = \det(A)\det(A^T) = \det(AA^T) = \det I = 1$.

**g. True.** If $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \neq \mathbf{0}$, then $\|A\mathbf{v}\| = \|\mathbf{v}\|$ gives $|\lambda|\,\|\mathbf{v}\| = \|\mathbf{v}\|$, hence $|\lambda| = 1$.

**h. True.** The hypothesis says $\|A\mathbf{u}\| = \|\mathbf{u}\|$ for every $\mathbf{u}$, so $A$ preserves norms. By the polarization identity it also preserves inner products, $\langle A\mathbf{u}, A\mathbf{v}\rangle = \langle \mathbf{u}, \mathbf{v}\rangle$ for all $\mathbf{u}, \mathbf{v}$, which means $A^TA = I$.
