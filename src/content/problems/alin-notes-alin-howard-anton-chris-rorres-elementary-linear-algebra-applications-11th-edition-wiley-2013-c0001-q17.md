---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 23 / book p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

Find a single elementary row operation that will create a 1 in the upper left corner of the given augmented matrix and will not create any fractions in its first row.

(a) $\begin{bmatrix} -3 & -1 & 2 & 4 \\ 2 & -3 & 3 & 2 \\ 0 & 2 & -3 & 1 \end{bmatrix}$

(b) $\begin{bmatrix} 0 & -1 & 5 & 0 \\ 2 & -9 & 3 & 2 \\ 1 & 4 & -3 & 3 \end{bmatrix}$

## Hint

Look for an entry in the first column that combines with the current upper-left entry to give 1 using only integer arithmetic.

## Solution

(a) Add 2 times row 2 to row 1: the new upper-left entry is $-3 + 2\cdot 2 = 1$, and the first row becomes $[1, -7, 8, 8]$, with no fractions.

(b) Interchange rows 1 and 3: the upper-left entry becomes 1, and the first row $[1, 4, -3, 3]$ has no fractions. (Adding row 3 to row 1 also works, giving $[1, 3, 2, 3]$.)