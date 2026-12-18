---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q93"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 93
question_label: "2.6 #4"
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
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q93.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Find the product $AB$, where

a) $A = \begin{bmatrix} 1 & 0 & 1 \\ 0 & -1 & -1 \\ -1 & 1 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 1 & -1 \\ 1 & -1 & 0 \\ -1 & 0 & 1 \end{bmatrix}$.

b) $A = \begin{bmatrix} 1 & -3 & 0 \\ 1 & 2 & 2 \\ 2 & 1 & -1 \end{bmatrix}$, $B = \begin{bmatrix} 1 & -1 & 2 & 3 \\ -1 & 0 & 3 & -1 \\ -3 & -2 & 0 & 2 \end{bmatrix}$.

c) $A = \begin{bmatrix} 0 & -1 \\ 7 & 2 \\ -4 & -3 \end{bmatrix}$, $B = \begin{bmatrix} 4 & -1 & 2 & 3 & 0 \\ -2 & 0 & 3 & 4 & 1 \end{bmatrix}$.

## Hint

Compute each entry as the dot product of a row of $A$ with a column of $B$.

## Solution

a) $AB = \boxed{\begin{bmatrix} -1 & 1 & 0 \\ 0 & 1 & -1 \\ 1 & -2 & 1 \end{bmatrix}}$.

b) $AB = \boxed{\begin{bmatrix} 4 & -1 & -7 & 6 \\ -7 & -5 & 8 & 5 \\ 4 & 0 & 7 & 3 \end{bmatrix}}$.

c) $AB = \boxed{\begin{bmatrix} 2 & 0 & -3 & -4 & -1 \\ 24 & -7 & 20 & 29 & 2 \\ -10 & 4 & -17 & -24 & -3 \end{bmatrix}}$.
