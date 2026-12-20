---
id: "alin-uas-pilgan-uas-alin-20-21-1-q22"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 22
question_label: "22"
points: 1
language: "id"
topics:
  - "determinants"
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Refleksi terhadap titik pangkal $(0, 0)$'
  - key: "b"
    text: 'Rotasi sebesar $180^\circ$ berlawanan arah jarum jam'
  - key: "c"
    text: 'Pencerminan terhadap garis $y = 3x$'
  - key: "d"
    text: 'Proyeksi pada garis $y = -x$'
correct_choice:
  - "d"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-pilgan-uas-alin-20-21-1-q22.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini transformasi linear yang mempunyai determinan sama dengan nol, adalah...

## Hint

A linear map has determinant zero exactly when it collapses some nonzero vector to zero.

## Solution

A transformation has determinant $0$ exactly when its standard matrix is singular, that is when it is not one-to-one.

- **a:** reflection through the origin is $(x, y) \mapsto (-x, -y)$, with matrix $\begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}$ and determinant $1$.
- **b:** rotation by $180^\circ$ is the same map, determinant $1$.
- **c:** a reflection across any line through the origin has determinant $-1$: it fixes the line and reverses the perpendicular direction, so it is invertible.
- **d:** projection onto the line $y = -x$ sends every vector to a multiple of $(1, -1)$ and kills the perpendicular direction $(1, 1)$: its matrix has rank $1$, so its determinant is $0$.

The answer is **d**.
