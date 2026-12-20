---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q22"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 22
question_label: "21"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 44-45)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide does not print a key line. Its explanation concludes that the statement is true."
---

## Problem

Sistem persamaan linear dengan 4 persamaan dan 5 unknown tidak mungkin konsisten dengan tepat satu solusi.

## Hint

A unique solution needs one pivot per unknown. How many pivots can 4 equations provide?

## Solution

**Benar** (true). Suppose the system is consistent and has exactly one solution. Then every unknown is a leading variable, so the coefficient matrix has rank equal to the number of unknowns, $5$. But the coefficient matrix has only $4$ rows, so its rank is at most $4$:

$$\operatorname{rank}(A) \le \min(4, 5) = 4 < 5.$$

A consistent system with rank $< 5$ has at least one free variable and therefore infinitely many solutions. So a system with 4 equations and 5 unknowns cannot be consistent with exactly one solution: it is either inconsistent or has infinitely many solutions.
