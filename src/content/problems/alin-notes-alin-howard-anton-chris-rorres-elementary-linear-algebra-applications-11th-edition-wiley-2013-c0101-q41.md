---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.10 (Leontief Input-Output Models)"
paper_slug: "alin-anton-11e-es110"
question_number: 0
question_label: "TF(d)"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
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
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 115)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(d) If the column sums of the consumption matrix are all less than 1, then the Leontief matrix is invertible.

## Hint

This is exactly the hypothesis of Theorem 1.10.1.

## Solution

**True.** The Leontief matrix is $I - C$. By Theorem 1.10.1, if every column sum of the consumption matrix $C$ is less than 1, then $I - C$ is invertible and its inverse has nonnegative entries.