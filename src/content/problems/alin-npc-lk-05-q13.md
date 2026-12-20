---
id: "alin-npc-lk-05-q13"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 13
question_label: "B4"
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

$T$ adalah transformasi linear satu-satu, maka $Kernel(T) = \{0\}$.

**Benar/Salah**

Alasan/penjelasan:

## Hint

Use the definition of one-to-one: $T(x) = T(y)$ forces $x = y$. Apply it to $x = v$ and $y = 0$ for $v$ in the kernel.

## Solution

**BENAR.**

If $T$ is one-to-one and $v \in Kernel(T)$, then $T(v) = 0 = T(0)$. Since $T$ is injective, $v = 0$. Hence $Kernel(T) = \{0\}$.

The converse also holds: if $Kernel(T) = \{0\}$ and $T(x) = T(y)$, then $T(x - y) = 0$, so $x - y = 0$ and $x = y$. Thus for a linear map, being one-to-one is equivalent to having a trivial kernel.
