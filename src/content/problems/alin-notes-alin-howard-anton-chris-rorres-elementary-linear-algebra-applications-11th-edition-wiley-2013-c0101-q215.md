---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q215"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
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
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)–(l) determine whether the statement is true or false, and justify your answer.

If $E$ is an elementary matrix, then $Ex = 0$ has only the trivial solution.

## Hint

Each elementary row operation can be undone by another elementary row operation.

## Solution

An elementary matrix is obtained from $I_n$ by a single elementary row operation: a row interchange, a row scaling by a nonzero constant, or a row addition. Each of these operations has an inverse of the same type, so $E$ is invertible.

If $Ex = 0$, then $x = E^{-1}0 = 0$. Hence the only solution is the trivial one, and the statement is true.
