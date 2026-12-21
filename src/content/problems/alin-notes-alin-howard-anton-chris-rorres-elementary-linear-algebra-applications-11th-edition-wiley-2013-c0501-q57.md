---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q57.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-14, find the $LDU$-decomposition of $A$.
$$A = \begin{bmatrix} 3 & -12 & 6 \\ 0 & 2 & 0 \\ 6 & -28 & 13 \end{bmatrix}$$

## Hint

Eliminate without row interchanges, then normalize both triangular factors to have 1's on the diagonal.

## Solution

Elimination with multipliers $0$ and $2$ for column 1, then $-2$ for column 2, gives
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 2 & -2 & 1 \end{bmatrix}\begin{bmatrix} 3 & -12 & 6 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
Splitting the diagonal of the second factor:
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 2 & -2 & 1 \end{bmatrix}\begin{bmatrix} 3 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & -4 & 2 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
So $L = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 2 & -2 & 1 \end{bmatrix}$, $D = \operatorname{diag}(3, 2, 1)$, $U = \begin{bmatrix} 1 & -4 & 2 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.
