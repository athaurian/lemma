---
id: "alin-npc-lk-05-q11"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 11
question_label: "B2"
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
correct_choice: "SALAH"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Didefinisikan $T: V \to V$ dengan $T(v) = v + u$ untuk suatu vektor tak nol $u$ dan untuk setiap $v$ pada $V$, maka $T$ adalah operator linear.

**Benar/Salah**

Alasan/penjelasan:

## Hint

Test the zero vector first. Every linear map satisfies $T(0) = 0$.

## Solution

**SALAH.**

Every linear map sends the zero vector to the zero vector, but
$$T(0) = 0 + u = u \neq 0.$$
Additivity also fails:
$$T(v + w) = v + w + u, \quad\text{while}\quad T(v) + T(w) = (v + u) + (w + u) = v + w + 2u.$$
The map is a translation of $V$ by $u$, which is an affine map, not a linear operator. It becomes linear only when $u = 0$.
