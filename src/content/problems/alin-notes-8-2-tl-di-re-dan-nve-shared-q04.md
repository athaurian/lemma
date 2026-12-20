---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 4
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 4: Fungsi bukan transformasi linier

4. Didefinisikan fungsi dari $\mathbb{R}^2$ ke $\mathbb{R}^3$:

$$T: (v_1, v_2) \mapsto (v_1, v_2, 5)$$

$T(u) = (u_1, u_2, 5)$

$T(v) = (v_1, v_2, 5)$

$T(v + w) = (v_1 + w_1, v_2 + w_2, 5)$

Tunjukkan $T(u + v)$ berbeda dengan $T(u) + T(v)$.

## Hint

Compute both sides of the additivity condition with the given coordinates and compare the third component.

## Solution

Take $u = (u_1, u_2)$ and $v = (v_1, v_2)$. Then

$$T(u + v) = T(u_1 + v_1, u_2 + v_2) = (u_1 + v_1, u_2 + v_2, 5)$$

while

$$T(u) + T(v) = (u_1, u_2, 5) + (v_1, v_2, 5) = (u_1 + v_1, u_2 + v_2, 10).$$

The third components differ, $5 \neq 10$, so $T(u + v) \neq T(u) + T(v)$ and $T$ is not linear.

A shorter reason: $T(0, 0) = (0, 0, 5) \neq (0, 0, 0)$, and a linear transformation must send the zero vector to the zero vector.
