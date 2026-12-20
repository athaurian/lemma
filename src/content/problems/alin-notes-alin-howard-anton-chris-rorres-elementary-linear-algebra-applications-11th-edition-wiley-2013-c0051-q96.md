---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q96.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 72 / book p. 58)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, determine whether the given matrix is elementary.

(a) $\begin{bmatrix}1&0\\0&\sqrt3\end{bmatrix}$
(b) $\begin{bmatrix}0&0&1\\0&1&0\\1&0&0\end{bmatrix}$
(c) $\begin{bmatrix}1&0&0\\0&1&9\\0&0&1\end{bmatrix}$
(d) $\begin{bmatrix}-1&0&0\\0&0&1\\0&1&0\end{bmatrix}$

## Hint

A matrix is elementary when it is obtained from an identity matrix by one single elementary row operation.

## Solution

(a) Elementary: multiply row 2 of $I_2$ by $\sqrt3$.

(b) Elementary: interchange rows 1 and 3 of $I_3$.

(c) Elementary: add 9 times row 3 of $I_3$ to row 2.

(d) Not elementary: it combines multiplying row 1 by $-1$ with interchanging rows 2 and 3, two operations.
