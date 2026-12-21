---
id: "alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.1 Pengenalan SPL (Agt 2023)"
paper_slug: "alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023"
question_number: 3
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-1-1-pengenalan-spl-agt-2023-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_1 Pengenalan SPL Agt 2023.pdf (p. 10)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide is animated and all animation states overlap in the PDF. The system and the substituted triples were reconstructed from the spans and the renders, and they agree with the printed verdict that (5, 5, 0) is a solution."
---

## Problem

Contoh 2: Diberikan spl berikut.

$$\begin{aligned} x_1 + x_2 + x_3 &= 10 \\ x_1 + x_3 &= 5 \\ 2x_1 + x_2 + 3x_3 &= 15 \end{aligned}$$

Periksa apakah $(5, 5, 0)$ merupakan penyelesaian spl tersebut.

## Hint

Substitute the triple into every equation. A triple is a solution only when it satisfies all equations at once.

## Solution

Substitute $x_1 = 5$, $x_2 = 5$, $x_3 = 0$ into each equation.

- Equation 1: $5 + 5 + 0 = 10$, which is true.
- Equation 2: $5 + 0 = 5$, which is true.
- Equation 3: $2(5) + 5 + 3(0) = 10 + 5 + 0 = 15$, which is true.

Every equation is satisfied, so $(5, 5, 0)$ is a solution.

The slide also tests two other triples. $(5, 0, 0)$ fails equations 1 and 3, because $5 \neq 10$ and $10 \neq 15$. $(5, 5, 5)$ fails equation 1, because $15 \neq 10$.
