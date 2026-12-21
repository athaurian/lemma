---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 49
question_label: "7.5 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "inner-product-spaces"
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
  - "true"
  - "false"
  - "false"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(e) determine whether the statement is true or false, and justify your answer.

a. The matrix $\begin{bmatrix} 0 & i \\ i & 2 \end{bmatrix}$ is Hermitian.

b. The matrix $\begin{bmatrix} -\frac{i}{\sqrt2} & \frac{i}{\sqrt6} & \frac{i}{\sqrt3} \\ 0 & -\frac{i}{\sqrt6} & \frac{i}{\sqrt3} \\ \frac{i}{\sqrt2} & \frac{i}{\sqrt6} & \frac{i}{\sqrt3} \end{bmatrix}$ is unitary.

c. The conjugate transpose of a unitary matrix is unitary.

d. Every unitarily diagonalizable matrix is Hermitian.

e. A positive integer power of a skew-Hermitian matrix is skew-Hermitian.

## Hint

Test each claim on the definitions $A^{*} = A$, $AA^{*} = I$, and $A^{*} = -A$, or on the spectral theorems.

## Solution

**a. False.** For $A = \begin{bmatrix} 0 & i \\ i & 2 \end{bmatrix}$ we have $a_{12} = i$ but $a_{21} = i \neq \overline{i} = -i$, so $A^{*} \neq A$.

**b. False.** The second row is $\left(0, -\frac{i}{\sqrt6}, \frac{i}{\sqrt3}\right)$, whose norm squared is $\frac16 + \frac13 = \frac12 \neq 1$, so the rows are not orthonormal and the matrix is not unitary.

**c. True.** If $AA^{*} = I$ then $(A^{*})(A^{*})^{*} = A^{*}A = I$, so $A^{*}$ is unitary.

**d. False.** The matrix $\begin{bmatrix} 1 & 0 \\ 0 & i \end{bmatrix}$ is unitary, hence unitarily diagonalizable, but it is not Hermitian.

**e. False.** For the skew-Hermitian matrix $A = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$ we have $A^{2} = -I$, and $-I$ is Hermitian but not skew-Hermitian since $(-I)^{*} = -I \neq I = -(-I)$.
