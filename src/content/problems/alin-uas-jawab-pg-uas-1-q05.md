---
id: "alin-uas-jawab-pg-uas-1-q05"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 5
question_label: "5"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 2)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 2)"
has_diagram: false
audit_notes:
  - "No key marking in the source. The answer was derived and it agrees with the saved answer."
---

## Problem

$T$ adalah pencerminan terhadap garis $y = x$, maka vektor eigen untuk nilai eigen $-1$ adalah semua vektor tidak nol pada garis $y = x$.

## Hint

A reflection fixes the mirror line and flips the perpendicular direction.

## Solution

**False.** The reflection across $y = x$ maps $(x,y)$ to $(y,x)$. Vectors on $y = x$ satisfy $(x,x) \mapsto (x,x)$, so they are eigenvectors with eigenvalue $1$, not $-1$. Eigenvalue $-1$ belongs to the perpendicular line $y = -x$, since $(x,-x) \mapsto (-x,x) = -(x,-x)$.

## Rubric Notes

Source markings: no highlight, the saved answer is False.
