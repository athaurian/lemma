---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q213"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "TF(g)"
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
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)–(l) determine whether the statement is true or false, and justify your answer.

If $A$ is a square matrix and the linear system $Ax = 0$ has multiple solutions for $x$, then $\det(A) = 0$.

## Hint

Argue the contrapositive: a nonzero determinant makes $A$ invertible and the solution unique.

## Solution

Suppose $\det(A) \neq 0$. Then $A$ is invertible, and multiplying $Ax = 0$ by $A^{-1}$ gives $x = 0$. So the homogeneous system has only the trivial solution when $\det(A) \neq 0$.

Conversely, multiple solutions of $Ax = 0$ means $A$ is not invertible, which forces $\det(A) = 0$. The statement is true.
