---
id: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Transformasi Linier"
paper_slug: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25"
question_number: 6
question_label: "Contoh 4"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8 bag 1 shared Transformasi Linier komplit 27 Nov 25.pdf (p. 21)"
rubric_files: []
has_diagram: false
---
## Problem

Didefinisikan fungsi dari $\mathbb{R}^2$ ke $\mathbb{R}^3$: $T: (v_1, v_2) \mapsto (v_1, v_2, 5)$.

Tunjukkan bahwa $T$ bukan transformasi linier.

## Hint

Compute both sides of the additivity identity. The constant third component does not behave like the rest of the formula.

## Solution

Take $v = (v_1, v_2)$ and $w = (w_1, w_2)$ in $\mathbb{R}^2$. Then

$$T(v + w) = T(v_1 + w_1, v_2 + w_2) = (v_1 + w_1,\, v_2 + w_2,\, 5),$$

while

$$T(v) + T(w) = (v_1, v_2, 5) + (w_1, w_2, 5) = (v_1 + w_1,\, v_2 + w_2,\, 10).$$

The third components differ, $5 \neq 10$, so $T(v + w) \neq T(v) + T(w)$ for every choice of $v$ and $w$. Since additivity fails, $T$ is not a linear transformation.

A shorter witness is $T(0, 0) = (0, 0, 5)$, since a linear transformation must send the zero vector to the zero vector.
