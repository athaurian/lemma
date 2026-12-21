---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 9 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch9sup"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q127.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

Find an $LU$-decomposition of $A = \begin{bmatrix} -6 & 2 \\ 6 & 0 \end{bmatrix}$.

## Hint

The first pivot is $-6$ and the multiplier is $6/(-6) = -1$.

## Solution

Add row 1 to row 2: the multiplier is $-1$, and the second pivot is $0 + 2 = 2$. Hence
\[\begin{bmatrix} -6 & 2 \\ 6 & 0 \end{bmatrix} = \begin{bmatrix} -6 & 0 \\ 6 & 2 \end{bmatrix}\begin{bmatrix} 1 & -1/3 \\ 0 & 1 \end{bmatrix}.\]
Multiplying the factors gives $\begin{bmatrix} -6 & 2 \\ 6 & -2 + 2 \end{bmatrix} = A$.
