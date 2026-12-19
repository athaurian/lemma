---
id: "dm2-postclass-quiz-10-q18"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 10 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-10-c"
question_number: 6
question_label: "6C"
points: 20
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-C.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-C.pdf (p. 2)"
references:
  - kind: problem
    label: "Problem 5"
    id: dm2-postclass-quiz-10-q17
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an official solution sheet: every question is printed with its answer inline, so the Problem section keeps only the question and the printed answer is recorded in the Rubric Notes."
  - "Problem 6 refers to the graph G3 defined in Problem 5 of Tipe C, recorded in references."
  - "Academic year and term inferred from the printed date (Kamis, 30 April 2026) as 2025/2026 Even."
---

## Problem

Tuliskanlah elemen adjacent matrix untuk graf $G_3$ ke dalam tabel berikut.

|  | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| 1 | $\square$ | $\square$ | $\square$ | $\square$ | $\square$ |
| 2 | $\square$ | $\square$ | $\square$ | $\square$ | $\square$ |
| 3 | $\square$ | $\square$ | $\square$ | $\square$ | $\square$ |
| 4 | $\square$ | $\square$ | $\square$ | $\square$ | $\square$ |
| 5 | $\square$ | $\square$ | $\square$ | $\square$ | $\square$ |

## Hint

Entry $A_{ij}$ counts the edges between $i$ and $j$. A loop sits on the diagonal, and a doubled edge contributes 2.

## Solution

The adjacency matrix of $G_3$ has $A_{ij}$ equal to the number of edges joining $i$ and $j$, with a loop counted on the diagonal:

- $(1, 1)$ gives $A_{11} = 1$
- $(1, 2)$ gives $A_{12} = A_{21} = 1$
- $(2, 3)$ gives $A_{23} = A_{32} = 1$
- $(3, 4)$ gives $A_{34} = A_{43} = 1$
- $(4, 2)$ gives $A_{42} = A_{24} = 1$
- the two copies of $(4, 5)$ give $A_{45} = A_{54} = 2$
- $(5, 5)$ gives $A_{55} = 1$

Every other entry is 0, so

$$
A = \begin{bmatrix}
1 & 1 & 0 & 0 & 0 \\
1 & 0 & 1 & 1 & 0 \\
0 & 1 & 0 & 1 & 0 \\
0 & 1 & 1 & 0 & 2 \\
0 & 0 & 0 & 2 & 1
\end{bmatrix}
$$

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, the printed table:

|  | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0 | 0 | 0 |
| 2 | 1 | 0 | 1 | 1 | 0 |
| 3 | 0 | 1 | 0 | 1 | 0 |
| 4 | 0 | 1 | 1 | 0 | 2 |
| 5 | 0 | 0 | 0 | 2 | 1 |