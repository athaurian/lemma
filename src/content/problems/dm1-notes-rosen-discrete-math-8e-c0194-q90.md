---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q90"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 90
question_label: "2.6 #1"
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
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q90.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 216)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Let $A = \begin{bmatrix} 1 & 1 & 1 & 3 \\ 2 & 0 & 4 & 6 \\ 1 & 1 & 3 & 7 \end{bmatrix}$.

a) What size is $A$?

b) What is the third column of $A$?

c) What is the second row of $A$?

d) What is the element of $A$ in the $(3, 2)$th position?

e) What is $A^t$?

## Hint

Recall that an $m \times n$ matrix has $m$ rows and $n$ columns. The $(i,j)$ entry is in row $i$ and column $j$, and the transpose swaps rows with columns.

## Solution

a) $A$ has 3 rows and 4 columns, so it is a $\boxed{3 \times 4}$ matrix.

b) The third column is $\boxed{\begin{bmatrix} 1 \\ 4 \\ 3 \end{bmatrix}}$.

c) The second row is $\boxed{\begin{bmatrix} 2 & 0 & 4 & 6 \end{bmatrix}}$.

d) The element in the $(3,2)$ position is the entry in row 3, column 2, which is $\boxed{1}$.

e) $A^t = \boxed{\begin{bmatrix} 1 & 2 & 1 \\ 1 & 0 & 1 \\ 1 & 4 & 3 \\ 3 & 6 & 7 \end{bmatrix}}$.
