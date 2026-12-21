---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q82"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 22
question_label: "22"
points: 1
language: "id"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Refleksi terhadap titik pangkal $(0, 0)$'
  - key: "b"
    text: 'Rotasi sebesar $180^{\circ}$ berlawanan arah jarum jam'
  - key: "c"
    text: 'Pencerminan terhadap garis $y = 3x$'
  - key: "d"
    text: 'Proyeksi pada garis $y = -x$'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: d is selected."
---

## Problem

Berikut ini transformasi linear yang mempunyai determinan sama dengan nol, adalah...

a. Refleksi terhadap titik pangkal $(0, 0)$

b. Rotasi sebesar $180^{\circ}$ berlawanan arah jarum jam

c. Pencerminan terhadap garis $y = 3x$

d. Proyeksi pada garis $y = -x$

## Hint

A zero determinant means the map collapses the plane onto a lower-dimensional set.

## Solution

- a. $(x, y) \mapsto (-x, -y)$ has matrix $-I$ and determinant $1$.
- b. A rotation has determinant $1$.
- c. A reflection has determinant $-1$.
- d. An orthogonal projection onto a line has rank 1, its image is a line, so its matrix has determinant $0$.

The answer is **d**.
