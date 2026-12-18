---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q92"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 92
question_label: "2.6 #3"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q92.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 216)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Find $AB$ if

a) $A = \begin{bmatrix} 2 & 1 \\ 3 & 2 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 4 \\ 1 & 3 \end{bmatrix}$.

b) $A = \begin{bmatrix} 1 & -1 \\ 0 & 1 \\ 2 & 3 \end{bmatrix}$, $B = \begin{bmatrix} 3 & -2 & -1 \\ 1 & 0 & 2 \end{bmatrix}$.

c) $A = \begin{bmatrix} 4 & -3 \\ 3 & -1 \\ 0 & -2 \\ -1 & 5 \end{bmatrix}$, $B = \begin{bmatrix} -1 & 3 & 2 & -2 \\ 0 & -1 & 4 & -3 \end{bmatrix}$.

## Hint

The $(i,j)$ entry of $AB$ is the dot product of row $i$ of $A$ with column $j$ of $B$. The product is defined when the number of columns of $A$ equals the number of rows of $B$.

## Solution

a) $AB = \begin{bmatrix} 2 \cdot 0 + 1 \cdot 1 & 2 \cdot 4 + 1 \cdot 3 \\ 3 \cdot 0 + 2 \cdot 1 & 3 \cdot 4 + 2 \cdot 3 \end{bmatrix} = \boxed{\begin{bmatrix} 1 & 11 \\ 2 & 18 \end{bmatrix}}$.

b) $AB = \boxed{\begin{bmatrix} 2 & -2 & -3 \\ 1 & 0 & 2 \\ 9 & -4 & 4 \end{bmatrix}}$.

c) $AB = \boxed{\begin{bmatrix} -4 & 15 & -4 & 1 \\ -3 & 10 & 2 & -3 \\ 0 & 2 & -8 & 6 \\ 1 & -8 & 18 & -13 \end{bmatrix}}$.
