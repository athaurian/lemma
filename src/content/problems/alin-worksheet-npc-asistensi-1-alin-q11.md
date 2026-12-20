---
id: "alin-worksheet-npc-asistensi-1-alin-q11"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 11
question_label: "Slide 15"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 15)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide says 'pilih semua jawaban yang benar' but prints no options. It is an open question, with the deck's answer on the same slide."
---

## Problem

SPL dengan banyak persamaan lebih sedikit daripada banyak unknown, maka kemungkinan yang dapat terjadi adalah SPL memiliki (pilih semua jawaban yang benar):

## Hint

Write $m$ for the number of equations and $n$ for the number of unknowns, with $m < n$. Bound the rank of the coefficient matrix and count free variables.

## Solution

The possible outcomes are **infinitely many solutions** or **inconsistent** (no solution). A unique solution is impossible.

Reason: the coefficient matrix $A$ is $m \times n$ with $m < n$, so

$$\operatorname{rank}(A) \le m < n.$$

If the system is consistent, the number of free variables is $n - \operatorname{rank}(A) \ge 1$, so the solution set is infinite. If it is inconsistent, there is no solution at all.

Examples with $m = 1$ and $n = 2$: the system $x + y = 1$ has infinitely many solutions, while $0x + 0y = 1$ has none.
