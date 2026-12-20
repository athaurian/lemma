---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q60.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Reduce
$$\begin{bmatrix} 2 & 1 & 3 \\ 0 & -2 & -29 \\ 3 & 4 & 5 \end{bmatrix}$$
to reduced row echelon form without introducing fractions at any intermediate stage.

## Hint

Work with integer row operations (multiplying a row by a nonzero integer before adding a multiple of another row) and postpone all divisions to the final normalization.

## Solution

Eliminate the 3 in the first column by replacing row 3 with $2$(row 3) $- 3$(row 1):
$$\begin{bmatrix} 2 & 1 & 3 \\ 0 & -2 & -29 \\ 0 & 5 & 1 \end{bmatrix}.$$
Eliminate the 5 in the second column by replacing row 3 with $2$(row 3) $+ 5$(row 2):
$$\begin{bmatrix} 2 & 1 & 3 \\ 0 & -2 & -29 \\ 0 & 0 & -143 \end{bmatrix}.$$
All entries are still integers. Now normalize (last step): multiply row 3 by $-\frac{1}{143}$, row 2 by $-\frac{1}{2}$, and row 1 by $\frac{1}{2}$, then clear upward:
$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
The determinant is $-143 \neq 0$, so the reduced row echelon form is the identity.