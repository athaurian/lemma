---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 6
question_label: "Contoh 4b"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 19)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 4b: fungsi bukan transf. linear

Didefinisikan fungsi dari $\mathbb{R}^3$ ke $\mathbb{R}^3$ sebagai berikut

$$T: \mathbb{R}^3 \to \mathbb{R}^3, \qquad T(x, y, z) = (xy, 2x - z, 0).$$

Ditunjukkan $T$ bukan $TL$. Untuk $v = (a, b, c)$ dan $w = (d, e, f)$:

$$T(v) = T(a, b, c) = (ab, 2a - c, 0)$$

$$T(w) = T(d, e, f) = (de, 2d - f, 0)$$

$$T(v) + T(w) = \ldots$$

$$T(v + w) = \ldots$$

$T$ bukan transformasi linear.

## Hint

Compute both sides symbolically. The product $xy$ in the first component is what breaks additivity.

## Solution

Adding the images componentwise,

$$T(v) + T(w) = (ab + de, 2a - c + 2d - f, 0).$$

Since $v + w = (a + d, b + e, c + f)$,

$$T(v + w) = ((a + d)(b + e), 2(a + d) - (c + f), 0) = (ab + ae + bd + de, 2a + 2d - c - f, 0).$$

The second components agree, but the first components differ by $ae + bd$. For a concrete failure take $v = (1, 0, 0)$ and $w = (0, 1, 0)$:

$$T(v) + T(w) = (0, 2, 0) + (0, 0, 0) = (0, 2, 0), \qquad T(v + w) = T(1, 1, 0) = (1, 2, 0).$$

Since $(1, 2, 0) \neq (0, 2, 0)$, additivity fails and $T$ is not a linear transformation.
