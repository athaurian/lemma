---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 7
question_label: "Contoh 4c"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 20)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide declares T: R^3 to R^4, but the printed formula has only three components. The formula is transcribed as printed."
---

## Problem

Contoh 4c: fungsi bukan transf. linear

Didefinisikan fungsi dari $\mathbb{R}^3$ ke $\mathbb{R}^4$ sebagai berikut

$$T: \mathbb{R}^3 \to \mathbb{R}^4, \qquad T(x, y, z) = (x^2, 2y + z, 0).$$

Ditunjukkan $T$ bukan $TL$. Untuk $v = (a, b, c)$ dan $w = (d, e, f)$:

$$T(v) = T(a, b, c) = \ldots$$

$$T(w) = T(d, e, f) = \ldots$$

$$T(v) + T(w) = \ldots$$

$$T(v + w) = \ldots$$

$T$ bukan transformasi linear.

## Hint

Compute both sides symbolically. The square $x^2$ in the first component is what breaks linearity.

## Solution

Applying the formula,

$$T(v) = (a^2, 2b + c, 0), \qquad T(w) = (d^2, 2e + f, 0),$$

so

$$T(v) + T(w) = (a^2 + d^2, 2b + c + 2e + f, 0).$$

Since $v + w = (a + d, b + e, c + f)$,

$$T(v + w) = ((a + d)^2, 2(b + e) + (c + f), 0) = (a^2 + 2ad + d^2, 2b + 2e + c + f, 0).$$

The second components agree, but the first components differ by $2ad$. For a concrete failure take $v = (1, 0, 0)$ and $w = (1, 0, 0)$:

$$T(v) + T(w) = (1, 0, 0) + (1, 0, 0) = (2, 0, 0), \qquad T(v + w) = T(2, 0, 0) = (4, 0, 0).$$

Since $(4, 0, 0) \neq (2, 0, 0)$, additivity fails and $T$ is not a linear transformation.
