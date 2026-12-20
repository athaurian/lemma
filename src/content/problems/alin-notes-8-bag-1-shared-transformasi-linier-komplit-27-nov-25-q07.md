---
id: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Transformasi Linier"
paper_slug: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25"
question_number: 7
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8 bag 1 shared Transformasi Linier komplit 27 Nov 25.pdf (p. 22)"
rubric_files: []
has_diagram: false
---
## Problem

Didefinisikan fungsi $T: \mathbb{R}^2 \to \mathbb{R}^3$

$$T: (v_1, v_2) \mapsto (v_1v_2,\, 2v_1,\, 2v_1 + 3v_2).$$

Tunjukkan $T$ bukan transformasi linier.

## Hint

Look for a single counterexample. Two vectors with a nonzero product give the first component of $T$ a value that additivity cannot reproduce.

## Solution

Take $v = (1, 0)$ and $w = (0, 1)$. Then

$$T(v + w) = T(1, 1) = (1 \cdot 1,\, 2,\, 2 + 3) = (1, 2, 5),$$

while

$$T(v) + T(w) = (0, 2, 2) + (0, 0, 3) = (0, 2, 5).$$

The first components are $1$ and $0$, so $T(v + w) \neq T(v) + T(w)$. Since additivity fails, $T$ is not a linear transformation.

Homogeneity fails as well: for $u = (1, 1)$,

$$T(2u) = T(2, 2) = (4, 4, 10) \neq 2T(1, 1) = (2, 4, 10).$$
