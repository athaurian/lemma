---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q65"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 5
question_label: "5"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: False is selected."
---

## Problem

$T$ adalah pencerminan terhadap garis $y = x$, maka vektor eigen untuk nilai eigen -1 adalah semua vektor tidak nol pada garis $y = x$.

## Hint

A reflection fixes the mirror line and reverses the perpendicular direction.

## Solution

The statement is **False**. Reflection over $y = x$ maps $(x, y) \mapsto (y, x)$, with matrix $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$.

- Eigenvalue $1$: vectors on $y = x$ are fixed.
- Eigenvalue $-1$: $(x, -x) \mapsto (-x, x) = -(x, -x)$, so the eigenvectors are the nonzero vectors on $y = -x$.

Hence the eigenvectors for $-1$ lie on $y = -x$, not on $y = x$.
