---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q120"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 60
question_label: "60"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: 'Pencerminan terhadap titik pangkal'
  - key: "b"
    text: 'Kontraksi'
  - key: "c"
    text: 'Transformasi nol'
  - key: "d"
    text: 'Rotasi sejauh $45^{\circ}$'
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 39)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: c is selected and highlighted."
---

## Problem

Berikut ini transformasi linear $T$ di ruang Euclid dengan $\operatorname{Kernel}(T) = \{0\}$, **kecuali**...

a. Pencerminan terhadap titik pangkal

b. Kontraksi

c. Transformasi nol

d. Rotasi sejauh $45^{\circ}$

## Hint

A map has trivial kernel exactly when it is injective.

## Solution

- a. Reflection over the origin is $-\mathbf{x}$, invertible with kernel $\{\mathbf{0}\}$.
- b. A contraction $T(\mathbf{x}) = k\mathbf{x}$ with $0 < |k| < 1$ is invertible, kernel $\{\mathbf{0}\}$.
- d. A rotation is invertible, kernel $\{\mathbf{0}\}$.
- c. The zero transformation sends every vector to $\mathbf{0}$, so its kernel is the whole space.

The answer is **c**.
