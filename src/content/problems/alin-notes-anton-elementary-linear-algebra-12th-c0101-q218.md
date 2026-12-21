---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q218"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 0
question_label: "TF(i)"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

(i) For all square matrices $A$ and $B$, it is true that $\det(A + B) = \det(A) + \det(B)$.

## Hint

Try $A = B = I_{2}$.

## Solution

Take $A = B = I_{2}$. Then $A + B = 2I_{2}$, so

$$\det(A + B) = \begin{vmatrix} 2 & 0 \\ 0 & 2 \end{vmatrix} = 4,$$

while

$$\det(A) + \det(B) = 1 + 1 = 2.$$

The two sides differ, so the identity fails in general. (The determinant is linear in each row separately, not in the whole matrix.)

The statement is **False**.
