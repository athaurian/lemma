---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q14"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 14
question_label: "14"
points: null
language: "id"
topics:
  - "linear-systems"
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 28-29)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ adalah matriks persegi yang memiliki invers, maka SPL $Ax = 0$ mempunyai solusi trivial saja.

## Hint

Multiply both sides of $Ax = 0$ by $A^{-1}$.

## Solution

**Benar** (true). Since $A$ is invertible, multiply both sides of $Ax = 0$ on the left by $A^{-1}$:

$$A^{-1}Ax = A^{-1}0 \quad\Longrightarrow\quad Ix = 0 \quad\Longrightarrow\quad x = 0.$$

So the only solution is the trivial one, $x = 0$. Equivalently, an invertible $A$ has $\det(A) \neq 0$, hence full rank and no free variables.
