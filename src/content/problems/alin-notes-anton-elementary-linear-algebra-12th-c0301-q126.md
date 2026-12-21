---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 126
question_label: "5.2 Exercise 20"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q126.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let

$$A = \begin{bmatrix} 1 & -2 & 8 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{bmatrix} \quad \text{and} \quad P = \begin{bmatrix} 1 & -4 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}.$$

Confirm that $P$ diagonalizes $A$, and then compute each of the following powers of $A$.

a. $A^{1000}$
b. $A^{-1000}$
c. $A^{2301}$
d. $A^{-2301}$

## Hint

After checking $AP = PD$, use $A^k = PD^kP^{-1}$ and the parity of the exponents. Note that the diagonal entries are $-1$, $-1$, and $1$.

## Solution

Compute $AP$ column by column:

$$A\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} -1 \\ -1 \\ 0 \end{bmatrix} = -1\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \quad A\begin{bmatrix} -4 \\ 0 \\ 1 \end{bmatrix} = \begin{bmatrix} 4 \\ 0 \\ -1 \end{bmatrix} = -1\begin{bmatrix} -4 \\ 0 \\ 1 \end{bmatrix}, \quad A\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} = 1\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}.$$

So $AP = PD$ with $D = \operatorname{diag}(-1, -1, 1)$, and since $\det(P) = 1 \neq 0$,

$$P^{-1}AP = D = \begin{bmatrix} -1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & -1 & 4 \end{bmatrix}.$$

Thus $A = PDP^{-1}$ and $A^k = PD^kP^{-1}$.

a. $D^{1000} = \operatorname{diag}(1, 1, 1) = I$, so $A^{1000} = PIP^{-1} = I$.

b. $A^{-1000} = (A^{1000})^{-1} = I^{-1} = I$.

c. $D^{2301} = \operatorname{diag}(-1, -1, 1) = D$ because $2301$ is odd, so $A^{2301} = PDP^{-1} = A$.

d. $A^{-2301} = (A^{2301})^{-1} = A^{-1}$. Since $A^2 = I$, we have $A^{-1} = A$, so $A^{-2301} = A = \begin{bmatrix} 1 & -2 & 8 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{bmatrix}$.
