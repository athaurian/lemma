---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q141.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546 / book p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

Find the equations of the lines that pass through the following points:

(a) $(1, -1)$, $(2, 2)$

(b) $(0, 1)$, $(1, -1)$

## Hint

Use Equation (4): $\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0$.

## Solution

(a)
\[\begin{vmatrix} x & y & 1 \\ 1 & -1 & 1 \\ 2 & 2 & 1 \end{vmatrix} = -3x + y + 4 = 0,\]
so the line is $3x - y - 4 = 0$.

(b)
\[\begin{vmatrix} x & y & 1 \\ 0 & 1 & 1 \\ 1 & -1 & 1 \end{vmatrix} = 2x + y - 1 = 0,\]
so the line is $2x + y - 1 = 0$.
