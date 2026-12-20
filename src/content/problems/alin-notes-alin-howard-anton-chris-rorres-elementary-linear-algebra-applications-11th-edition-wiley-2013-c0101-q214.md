---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q214"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "TF(h)"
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

If $A$ is an $n \times n$ matrix and there exists an $n \times 1$ matrix $b$ such that the linear system $Ax = b$ has no solutions, then the reduced row echelon form of $A$ cannot be $I_n$.

## Hint

Suppose the reduced row echelon form is $I_n$ and see what that says about solving $Ax = b$.

## Solution

If the reduced row echelon form of $A$ is $I_n$, then $A$ is row equivalent to $I_n$ and hence invertible. For an invertible $A$ the system $Ax = b$ has the solution $x = A^{-1}b$ for every $b$, with no exception.

Since some $b$ makes the system inconsistent, $A$ cannot be invertible, so its reduced row echelon form cannot be $I_n$. The statement is true.
