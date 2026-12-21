---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q56.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-14, find the $LDU$-decomposition of $A$.
$$A = \begin{bmatrix} 2 & 2 \\ 4 & 1 \end{bmatrix}$$

## Hint

Eliminate to get $A = LU$ with $L$ unit lower triangular, then split the diagonal of $U$ into $D$.

## Solution

Elimination with multiplier $2$ gives
$$A = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 2 & 2 \\ 0 & -3 \end{bmatrix}.$$
Splitting the diagonal of the second factor:
$$A = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 0 & -3 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.$$
So $L = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}$, $D = \begin{bmatrix} 2 & 0 \\ 0 & -3 \end{bmatrix}$, $U = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$.
