---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.5, Exercise Set 10.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es105"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q31.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 582 / book p. 568)"
rubric_files: []
has_diagram: false
---

## Problem

2. Draw a diagram of the directed graph corresponding to each of the following vertex matrices.

(a) $\begin{bmatrix} 0 & 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 & 0 \\ 1 & 1 & 1 & 0 & 0 \end{bmatrix}$

(b) $\begin{bmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{bmatrix}$

(c) $\begin{bmatrix} 0 & 1 & 0 & 1 & 0 & 1 \\ 1 & 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 0 & 1 & 0 \end{bmatrix}$

## Hint

A $1$ in row $i$, column $j$ means an arrow from $P_i$ to $P_j$.

## Solution

(a) $P_1 \to P_3$. $P_2 \to P_1, P_5$. $P_3 \to P_2, P_4, P_5$. $P_4$ has no outgoing arrow. $P_5 \to P_1, P_2, P_3$. Draw five vertices and these nine arrows.

(b) $P_1 \to P_2, P_3$. $P_2 \to P_1$. $P_3 \to P_4$. $P_4 \to P_1, P_3$. Draw four vertices and these six arrows.

(c) $P_1 \to P_2, P_4, P_6$. $P_2 \to P_1, P_5$. $P_3$ has no outgoing arrow. $P_4 \to P_1, P_2, P_5$. $P_5 \to P_4, P_6$. $P_6 \to P_2, P_5$. Draw six vertices and these twelve arrows.
