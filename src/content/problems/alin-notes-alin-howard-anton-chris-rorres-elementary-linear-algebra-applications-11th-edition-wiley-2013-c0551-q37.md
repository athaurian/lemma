---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.5, Exercise Set 10.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es105"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q37.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 583 / book p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

8. Five baseball teams play each other one time with the following results:
$$\begin{aligned} &A \text{ beats } B, C, D \\ &B \text{ beats } C, E \\ &C \text{ beats } D, E \\ &D \text{ beats } B \\ &E \text{ beats } A, D \end{aligned}$$
Rank the five baseball teams in accordance with the powers of the vertices they correspond to in the dominance-directed graph representing the outcomes of the games.

## Hint

Build the vertex matrix with $m_{ij} = 1$ when team $i$ beat team $j$, then rank the row sums of $M + M^2$.

## Solution

With the teams ordered $A, B, C, D, E$,
$$M = \begin{bmatrix} 0 & 1 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 1 & 1 \\ 0 & 1 & 0 & 0 & 0 \\ 1 & 0 & 0 & 1 & 0 \end{bmatrix}, \qquad A = M + M^2 = \begin{bmatrix} 0 & 2 & 2 & 2 & 2 \\ 1 & 0 & 1 & 2 & 2 \\ 1 & 1 & 0 & 2 & 1 \\ 0 & 1 & 1 & 0 & 1 \\ 1 & 2 & 1 & 2 & 0 \end{bmatrix}.$$
The row sums are

| Team | $A$ | $B$ | $C$ | $D$ | $E$ |
| --- | --- | --- | --- | --- | --- |
| Power | 8 | 6 | 5 | 3 | 6 |

So the ranking is: $A$ has the highest power. $B$ and $E$ tie for second. $C$ comes fourth and $D$ last.
