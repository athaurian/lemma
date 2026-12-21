---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 9 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch9sup"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q129.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

Find an $LU$-decomposition of $A = \begin{bmatrix} 2 & 4 & 6 \\ 1 & 4 & 7 \\ 1 & 3 & 7 \end{bmatrix}$.

## Hint

The first pivot is $2$, with multipliers $\frac{1}{2}$ and $\frac{1}{2}$.

## Solution

Elimination: with pivot $2$ and multipliers $\frac{1}{2}$ and $\frac{1}{2}$,
\[R_2 \to \begin{bmatrix} 0 & 2 & 4 \end{bmatrix}, \qquad R_3 \to \begin{bmatrix} 0 & 1 & 4 \end{bmatrix}.\]
The second pivot is $2$ with multiplier $\frac{1}{2}$, giving $R_3 \to \begin{bmatrix} 0 & 0 & 2 \end{bmatrix}$. Hence
\[A = \begin{bmatrix} 2 & 0 & 0 \\ 1 & 2 & 0 \\ 1 & 1 & 2 \end{bmatrix}\begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix}.\]
