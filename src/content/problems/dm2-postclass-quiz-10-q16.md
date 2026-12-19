---
id: "dm2-postclass-quiz-10-q16"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 10 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-10-c"
question_number: 4
question_label: "4C"
points: 20
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-C.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-C.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an official solution sheet: every question is printed with its answer inline, so the Problem section keeps only the question and the printed answers are recorded in the Rubric Notes."
  - "Academic year and term inferred from the printed date (Kamis, 30 April 2026) as 2025/2026 Even."
---

## Problem

Tentukan jumlah sisi pada graf-graf sederhana berikut.

a. Jumlah sisi graf lengkap dengan 109 verteks adalah: $\ldots$

b. Jumlah sisi graf siklis dengan 76 verteks adalah: $\ldots$

c. Jumlah sisi sebuah hypercube dengan 4 dimensi adalah: $\ldots$

d. Jumlah sisi graf roda dengan 80 verteks ($W_{79}$) adalah: $\ldots$

## Hint

Recall the edge counts of the special graphs:

- $K_n$: $\binom{n}{2}$ edges
- $C_n$: $n$ edges
- $Q_n$: $n 2^{n-1}$ edges
- $W_n$: $2n$ edges (a rim cycle plus a hub)

## Solution

**a.** The complete graph $K_{109}$ joins every pair of its 109 vertices, so it has $\binom{109}{2} = \frac{109 \cdot 108}{2} = 5886$ edges.

**b.** The cycle graph $C_{76}$ has exactly one edge per vertex, so 76 edges.

**c.** The 4-dimensional hypercube $Q_4$ has $2^4 = 16$ vertices, each joined to 4 neighbours (flip one of 4 bits), so it has $\frac{16 \cdot 4}{2} = 32$ edges.

**d.** A wheel on 80 vertices has a rim cycle through 79 vertices, with 79 edges, plus a hub joined to all 79 rim vertices, with 79 more edges. Hence $79 + 79 = 158$ edges.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim:

- a. $5886$
- b. $76$
- c. $32$
- d. $158$