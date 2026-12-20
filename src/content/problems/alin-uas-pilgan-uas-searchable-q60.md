---
id: 'alin-uas-pilgan-uas-searchable-q60'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 60
question_label: "60"
points: 1
language: "id"
topics:
  - 'linear-transformations'
difficulty: 1
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Pencerminan terhadap titik pangkal'
  - key: 'b'
    text: 'Kontraksi'
  - key: 'c'
    text: 'Transformasi nol'
  - key: 'd'
    text: 'Rotasi sejauh $45^\circ$'
correct_choice:
  - 'c'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 19)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini transformasi linear $T$ di ruang Euclid dengan $\operatorname{Kernel}(T) = \{0\}$, **kecuali**...

## Hint

A map with trivial kernel is injective. Which map sends every vector to zero?

## Solution

- **a** reflection through the origin is invertible, kernel $\{\mathbf{0}\}$.
- **b** contraction (scaling by a factor $0 < c < 1$) is invertible, kernel $\{\mathbf{0}\}$.
- **c** the zero map sends every vector to $\mathbf{0}$, so its kernel is the whole space, not $\{\mathbf{0}\}$.
- **d** rotation by $45^\circ$ is invertible, kernel $\{\mathbf{0}\}$.

The answer is **c**.
