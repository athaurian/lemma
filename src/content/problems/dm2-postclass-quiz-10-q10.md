---
id: "dm2-postclass-quiz-10-q10"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 10 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-10-b"
question_number: 4
question_label: "4B"
points: 20
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-B.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-B.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an official solution sheet: every question is printed with its answer inline, so the Problem section keeps only the question and the printed answers are recorded in the Rubric Notes."
  - "Academic year and term inferred from the printed date (Kamis, 30 April 2026) as 2025/2026 Even."
---

## Problem

Tentukan jumlah sisi pada graf-graf sederhana berikut.

a. Jumlah sisi graf lengkap dengan 99 verteks adalah: $\ldots$

b. Jumlah sisi graf siklis dengan 67 verteks adalah: $\ldots$

c. Jumlah sisi sebuah hypercube dengan 4 dimensi adalah: $\ldots$

d. Jumlah sisi graf roda dengan 40 verteks ($W_{39}$) adalah: $\ldots$

## Hint

Recall the edge counts of the special graphs:

- $K_n$: $\binom{n}{2}$ edges
- $C_n$: $n$ edges
- $Q_n$: $n 2^{n-1}$ edges
- $W_n$: $2n$ edges (a rim cycle plus a hub)

## Solution

**a.** The complete graph $K_{99}$ joins every pair of its 99 vertices, so it has $\binom{99}{2} = \frac{99 \cdot 98}{2} = 4851$ edges.

**b.** The cycle graph $C_{67}$ has exactly one edge per vertex, so 67 edges.

**c.** The 4-dimensional hypercube $Q_4$ has $2^4 = 16$ vertices, each joined to 4 neighbours (flip one of 4 bits), so it has $\frac{16 \cdot 4}{2} = 32$ edges.

**d.** A wheel on 40 vertices has a rim cycle through 39 vertices, with 39 edges, plus a hub joined to all 39 rim vertices, with 39 more edges. Hence $39 + 39 = 78$ edges.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim:

- a. $4851$
- b. $67$
- c. $32$
- d. $78$