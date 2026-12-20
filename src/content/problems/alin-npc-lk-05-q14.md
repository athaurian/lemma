---
id: "alin-npc-lk-05-q14"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 14
question_label: "B5"
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "BENAR"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Operator linear $T$ di $\mathbb{R}^{n}$ mempunyai invers, maka $Rank(T) = n$.

**Benar/Salah**

Alasan/penjelasan:

## Hint

An invertible operator is one-to-one. Combine that with the rank-nullity theorem.

## Solution

**BENAR.**

If $T$ is invertible, then $T$ is one-to-one, so $Kernel(T) = \{0\}$ and $Nulitas(T) = 0$. By the rank-nullity theorem,
$$Rank(T) = n - Nulitas(T) = n.$$
Equivalently, the standard matrix $[T]$ is invertible, hence has rank $n$.
