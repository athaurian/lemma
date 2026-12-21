---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 68
question_label: "TF(j)"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 202)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(k) determine whether the statement is true or false, and justify your answer.

(j) The set of upper triangular $n \times n$ matrices is a subspace of the vector space of all $n \times n$ matrices.

## Hint

Check that sums and scalar multiples of upper triangular matrices stay upper triangular.

## Solution

**True.** If $A = [a_{ij}]$ and $B = [b_{ij}]$ are upper triangular, then $a_{ij} = b_{ij} = 0$ for $i > j$, so $a_{ij} + b_{ij} = 0$ and $ka_{ij} = 0$ for $i > j$. Hence $A + B$ and $kA$ are upper triangular, and the zero matrix is upper triangular.
