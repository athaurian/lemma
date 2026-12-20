---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q167"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 0
question_label: "TF(f)"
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
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 132)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

If the sum of the second and fourth row vectors of a $6 \times 6$ matrix $A$ is equal to the last row vector, then $\det(A) = 0$.

## Hint

Recall the effect of the relevant row or column operation on a determinant, or whether the condition forces the rows to be dependent.

## Solution

The condition says $R_6 = R_2 + R_4$, so $R_6 - R_2 - R_4 = 0$ is a nontrivial linear combination of the rows that equals the zero vector. The rows are linearly dependent, so $A$ is singular and $\det(A) = 0$.
