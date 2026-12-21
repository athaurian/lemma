---
id: "alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.1 Pengenalan SPL (Agt 2023)"
paper_slug: "alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023"
question_number: 4
question_label: "Metode eliminasi-substitusi"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_1 Pengenalan SPL Agt 2023.pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

Selesaikan spl berikut dengan metode eliminasi-substitusi.

$$\begin{aligned} -2x + y + z &= 3 && \text{persamaan 1} \\ x + 2y + 2z &= 11 && \text{persamaan 2} \\ 3x + y + 5z &= 8 && \text{persamaan 3} \end{aligned}$$

## Hint

Eliminate one variable at a time by adding or subtracting suitable multiples of two equations, then back-substitute the values you find.

## Solution

**1. Eliminate $x$ from equations 1 and 2.** Multiply equation 2 by $2$:

$$-2x + y + z = 3$$
$$2x + 4y + 4z = 22$$

Adding the two equations gives $5y + 5z = 25$, that is $y + z = 5$.

**2. Eliminate $x$ from equations 2 and 3.** Multiply equation 2 by $3$:

$$3x + 6y + 6z = 33$$
$$3x + y + 5z = 8$$

Subtracting equation 3 from the first gives $5y + z = 25$.

**3. Eliminate $z$.** Subtract $y + z = 5$ from $5y + z = 25$:

$$4y = 20 \implies y = 5.$$

**4. Substitute $y = 5$ into $y + z = 5$:** $5 + z = 5$, so $z = 0$.

**5. Substitute $y = 5$ and $z = 0$ into equation 2:** $x + 10 + 0 = 11$, so $x = 1$.

The solution is $(x, y, z) = (1, 5, 0)$.
