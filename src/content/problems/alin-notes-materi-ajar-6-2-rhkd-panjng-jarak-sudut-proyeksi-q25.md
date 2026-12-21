---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 25
question_label: "Latihan Soal B/S"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
correct_choice:
  - "B"
  - "B"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 46)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide is a photograph of a projected page. Both items are marked B in handwriting."
  - "Academic year and term are not printed on the slides."
---

## Problem

1. $W = \{(0,y) \mid y \in R\}$, $W^\perp = \{(x,0) \mid x \in R\}$ B/S
2. $U = \{(a,0,b) \mid a,b \in R\}$, $U^\perp = \{(0,c,0) \mid c \in R\}$ B/S

## Hint

Check two things for each pair: every vector of the first subspace is orthogonal to every vector of the second, and the dimensions add up to the dimension of the ambient space.

## Solution

1. **B.** $W$ adalah sumbu-$y$ dan $W^\perp$ adalah sumbu-$x$. Setiap $(0,y)$ ortogonal dengan setiap $(x,0)$ karena $0\cdot x + y\cdot 0 = 0$, dan $\dim W + \dim W^\perp = 1 + 1 = 2 = \dim R^2$, sehingga $W^\perp$ tepat sama dengan sumbu-$x$.

2. **B.** $U = \{(a,0,b)\}$ adalah bidang-$xz$ (semua vektor dengan komponen $y = 0$). Vektor $(0,c,0)$ ortogonal dengannya karena $a\cdot 0 + 0\cdot c + b\cdot 0 = 0$, dan $\dim U + \dim U^\perp = 2 + 1 = 3 = \dim R^3$. Jadi $U^\perp = \{(0,c,0) \mid c \in R\}$ adalah sumbu-$y$.
