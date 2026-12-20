---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q220"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q220.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 96 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

Find the standard matrix for the transformation $T$ defined by the formula.

(a) $T(x_1,x_2)=(x_2,\ -x_1,\ x_1+3x_2,\ x_1-x_2)$

(b) $T(x_1,x_2,x_3,x_4)=(7x_1+2x_2-x_3+x_4,\ x_2+x_3,\ -x_1)$

(c) $T(x_1,x_2,x_3)=(0,0,0,0,0)$

(d) $T(x_1,x_2,x_3,x_4)=(x_4,\ x_1,\ x_3,\ x_2,\ x_1-x_3)$

## Hint

The $j$th column is $T(\mathbf{e}_j)$.

## Solution

(a) $\begin{bmatrix}0&1\\-1&0\\1&3\\1&-1\end{bmatrix}$

(b) $\begin{bmatrix}7&2&-1&1\\0&1&1&0\\-1&0&0&0\end{bmatrix}$

(c) The $5\times3$ zero matrix.

(d) $\begin{bmatrix}0&0&0&1\\1&0&0&0\\0&0&1&0\\0&1&0&0\\1&0&-1&0\end{bmatrix}$
