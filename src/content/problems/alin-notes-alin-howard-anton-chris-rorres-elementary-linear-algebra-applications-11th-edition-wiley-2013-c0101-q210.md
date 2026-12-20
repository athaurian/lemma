---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q210"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "TF(d)"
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
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)–(l) determine whether the statement is true or false, and justify your answer.

A square matrix $A$ is invertible if and only if $\det(A) = 0$.

## Hint

Recall the correct criterion, then look for a matrix that is invertible with a nonzero determinant.

## Solution

The correct theorem is: $A$ is invertible if and only if $\det(A) \neq 0$. As printed, the statement fails in both directions.

- $A = I_2$ is invertible, but $\det(I_2) = 1 \neq 0$.
- $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ has $\det(A) = 0$, but it is not invertible.

The statement is false.
