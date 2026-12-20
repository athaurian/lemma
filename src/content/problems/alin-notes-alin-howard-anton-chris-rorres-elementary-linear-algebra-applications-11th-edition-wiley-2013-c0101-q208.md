---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q208"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "TF(b)"
language: "en"
topics:
  - "determinants"
difficulty: 2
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

If $A$ and $B$ are square matrices of the same size such that $\det(A) = \det(B)$, then $\det(A + B) = 2\det(A)$.

## Hint

Determinants are not additive. Try two matrices with equal determinants whose sum is singular.

## Solution

The determinant is not a linear function of the matrix, so equal determinants of $A$ and $B$ say nothing about $\det(A + B)$.

Let $A = I_2$ and $B = -I_2$. Then $\det(A) = 1 = \det(B)$, but $A + B = 0$ and $\det(0) = 0 \neq 2$. The statement is false.
