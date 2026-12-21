---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q20.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19–20, find all values of $k$ for which the given augmented matrix corresponds to a consistent linear system.

a. $\begin{bmatrix} 3 & -4 & k \\ -6 & 8 & 5 \end{bmatrix}$

b. $\begin{bmatrix} k & 1 & -2 \\ 4 & -1 & 2 \end{bmatrix}$

## Hint

Clear one row against the other and look at the constant left in the last column. The system is consistent when that constant is zero or when a pivot is nonzero.

## Solution

a. Add 2 times row 1 to row 2:
$$\begin{bmatrix} 3 & -4 & k \\ 0 & 0 & 5 + 2k \end{bmatrix}.$$
The second row says $0 = 5 + 2k$, so the system is consistent exactly when $k = -\frac{5}{2}$.

b. The coefficient determinant is $-(k + 4)$. If $k \neq -4$ the system has a unique solution, and if $k = -4$ the second row is the negative of the first, so there are infinitely many solutions. The system is consistent for every value of $k$.
