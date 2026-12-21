---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 38)"
rubric_files: []
has_diagram: false
---

## Problem

Find two different row echelon forms of
$$\begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix}.$$
This exercise shows that a matrix can have multiple row echelon forms.

## Hint

The leading 1 of the first row need not stay in the first column: swap the rows first, or use a different first pivot, and you get a different echelon form.

## Solution

First echelon form. Subtract 2 times row 1 from row 2:
$$\begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix} \to \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}.$$

Second echelon form. Swap the rows, halve the first row, subtract the first row from the second, then multiply the second row by $-2$:
$$\begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix} \to \begin{bmatrix} 2 & 7 \\ 1 & 3 \end{bmatrix} \to \begin{bmatrix} 1 & \frac{7}{2} \\ 1 & 3 \end{bmatrix} \to \begin{bmatrix} 1 & \frac{7}{2} \\ 0 & -\frac{1}{2} \end{bmatrix} \to \begin{bmatrix} 1 & \frac{7}{2} \\ 0 & 1 \end{bmatrix}.$$

Both matrices have leading 1's moving to the right, but they are different: $\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix} \neq \begin{bmatrix} 1 & \frac{7}{2} \\ 0 & 1 \end{bmatrix}$.
