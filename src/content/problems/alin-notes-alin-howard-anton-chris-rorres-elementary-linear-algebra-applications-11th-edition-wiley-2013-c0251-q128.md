---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 128
question_label: "4.10 Exercise 22"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q128.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 292 / book p. 278)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 21–22, determine whether multiplication by $A$ is a one-to-one matrix transformation.

22. (a) $A = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & -1 \end{bmatrix}$ (b) $A = \begin{bmatrix} 4 & 3 \\ 1 & 1 \end{bmatrix}$

## Hint

Check the rank against the number of columns.

## Solution

**(a)** The columns are dependent, for example column 3 equals column 2 minus column 1. The rank is 2, less than the number of columns, so the transformation is not one-to-one.

**(b)** $\det(A) = 4 - 3 = 1 \neq 0$, so $A$ is invertible and the transformation is one-to-one.
