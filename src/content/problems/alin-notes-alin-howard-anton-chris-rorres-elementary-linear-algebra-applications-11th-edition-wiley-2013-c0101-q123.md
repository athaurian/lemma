---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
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
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files: []
has_diagram: false
---

## Problem

(i) For all square matrices $A$ and $B$, it is true that $\det(A+B) = \det(A) + \det(B)$.

## Hint

Try $A = B = I_2$.

## Solution

Take $A = B = I_2$. Then $A + B = 2I_2$, so
$$\det(A+B) = \begin{vmatrix} 2 & 0 \\ 0 & 2 \end{vmatrix} = 4,$$
while
$$\det(A) + \det(B) = 1 + 1 = 2.$$
The two sides differ, so the identity fails in general.

The statement is **False**.
