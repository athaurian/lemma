---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q75"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 15
question_label: "15"
points: 1
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected, with the note T(x) = [T] x, 6x1 = 6x11 . 11x1."
---

## Problem

Jika $T$ adalah transformasi linear di ruang Euclid $T : R^{11} \longrightarrow R^{6}$, maka $[T]$ berordo $6 \times 11$.

## Hint

The standard matrix of $T : R^{n} \to R^{m}$ is $m \times n$, since it maps a column of $n$ entries to a column of $m$ entries.

## Solution

For $T : R^{n} \to R^{m}$ the standard matrix satisfies $T(\mathbf{x}) = [T]\mathbf{x}$ with $[T]$ of size $m \times n$. Here $n = 11$ and $m = 6$, so $[T]$ is $6 \times 11$ (consistent with $6 \times 1 = 6 \times 11 \cdot 11 \times 1$). The statement is **True**.
