---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q113"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 113
question_label: "2.6 #24"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 218)"
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q107
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

a) Show that the system of simultaneous linear equations

$$
\begin{aligned}
a_{11}x_1 + a_{12}x_2 + \cdots + a_{1n}x_n &= b_1 \\
a_{21}x_1 + a_{22}x_2 + \cdots + a_{2n}x_n &= b_2 \\
&\vdots \\
a_{n1}x_1 + a_{n2}x_2 + \cdots + a_{nn}x_n &= b_n
\end{aligned}
$$

in the variables $x_1, x_2, \dots, x_n$ can be expressed as $AX = B$, where $A = [a_{ij}]$, $X$ is an $n \times 1$ matrix with $x_i$ the entry in its $i$th row, and $B$ is an $n \times 1$ matrix with $b_i$ the entry in its $i$th row.

b) Show that if the matrix $A = [a_{ij}]$ is invertible (as defined in the preamble to Exercise 18), then the solution of the system in part (a) can be found using the equation $X = A^{-1}B$.

## Hint

For (a), the $i$th entry of $AX$ is the left side of the $i$th equation. For (b), multiply $AX = B$ by $A^{-1}$ on the left and check that $X = A^{-1}B$ indeed solves the system.

## Solution

a) The $i$th entry of the product $AX$ is $\sum_{j=1}^{n} a_{ij} x_j = a_{i1}x_1 + \cdots + a_{in}x_n$, and the $i$th entry of $B$ is $b_i$. Two column matrices are equal exactly when all entries agree, so $AX = B$ is exactly the system of $n$ equations.

b) Suppose $A$ is invertible. If $X$ is a solution, then $AX = B$, and multiplying both sides on the left by $A^{-1}$ gives

$$
X = A^{-1}AX = A^{-1}B.
$$

Conversely, $X = A^{-1}B$ solves the system because $A(A^{-1}B) = (AA^{-1})B = B$. Hence the solution is unique and equals $A^{-1}B$.
