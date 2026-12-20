---
id: "alin-uas-pilgan-uas-alin-20-21-1-q60"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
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
    text: 'Rotasi sejauh $45^\circ$'
correct_choice:
  - "c"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini transformasi linear $T$ di ruang Euclid dengan $\operatorname{Kernel}(T) = \{0\}$, **kecuali**...

## Hint

A map has trivial kernel exactly when it is one-to-one. Which map sends everything to zero?

## Solution

$\operatorname{Kernel}(T) = \{\mathbf{0}\}$ means $T$ is one-to-one (invertible, in finite dimension).

- **a:** reflection through the origin is invertible, kernel $\{\mathbf{0}\}$.
- **b:** contraction $T(\mathbf{v}) = k\mathbf{v}$ with $0 < k < 1$ is invertible, kernel $\{\mathbf{0}\}$.
- **d:** rotation by $45^\circ$ is invertible, kernel $\{\mathbf{0}\}$.
- **c:** the zero transformation sends every vector to $\mathbf{0}$, so its kernel is the whole space, not $\{\mathbf{0}\}$.

The answer is **c**.
