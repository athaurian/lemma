---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q216"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "TF(j)"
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
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)–(l) determine whether the statement is true or false, and justify your answer.

If $A$ is an invertible matrix, then the linear system $Ax = 0$ has only the trivial solution if and only if the linear system $A^{-1}x = 0$ has only the trivial solution.

## Hint

If $A$ is invertible, then so is $A^{-1}$, and each system can be multiplied by the inverse of its coefficient matrix.

## Solution

Assume $A$ is invertible, so $A^{-1}$ is invertible as well.

- $Ax = 0$ gives $x = A^{-1}0 = 0$, so it has only the trivial solution.
- $A^{-1}x = 0$ gives $x = A0 = 0$, so it has only the trivial solution.

Both statements are true, so the biconditional is true.
