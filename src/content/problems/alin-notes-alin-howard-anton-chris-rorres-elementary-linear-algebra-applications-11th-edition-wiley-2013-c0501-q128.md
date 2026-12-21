---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 9 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch9sup"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q128.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

Find the $LDU$-decomposition of the matrix $A$ in Exercise 1.

## Hint

Split the diagonal of $U$ from the $LU$-decomposition $A = \begin{bmatrix} -6 & 0 \\ 6 & 2 \end{bmatrix}\begin{bmatrix} 1 & -1/3 \\ 0 & 1 \end{bmatrix}$.

## Solution

From Exercise 1, $A = LU$ with $L = \begin{bmatrix} -6 & 0 \\ 6 & 2 \end{bmatrix}$ and $U = \begin{bmatrix} 1 & -1/3 \\ 0 & 1 \end{bmatrix}$. Write $L = L_1D$ with $L_1$ unit lower triangular and $D = \operatorname{diag}(-6, 2)$:
\[A = \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} -6 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & -1/3 \\ 0 & 1 \end{bmatrix}.\]
