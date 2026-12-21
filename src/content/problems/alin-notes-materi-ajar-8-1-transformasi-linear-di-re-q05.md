---
id: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.1 Transformasi Linear di Ruang Euclid"
paper_slug: "alin-notes-materi-ajar-8-1-transformasi-linear-di-re"
question_number: 5
question_label: "Contoh 4a"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_1 Transformasi Linear di RE.pdf (p. 18)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide shows the disproof without printing a task sentence. The title 'Contoh 4a: fungsi bukan transf. linear' makes the task explicit."
---

## Problem

Contoh 4a: fungsi bukan transf. linear

Didefinisikan fungsi dari $\mathbb{R}^2$ ke $\mathbb{R}^3$ sebagai berikut

$$T: \mathbb{R}^2 \to \mathbb{R}^3, \qquad T: (v_1, v_2) \mapsto (v_1, v_2, 5).$$

Tunjukkan bahwa $T$ bukan transformasi linear.

## Hint

Compare $T(v + w)$ with $T(v) + T(w)$. The constant third component is the obstruction.

## Solution

Take $v = (v_1, v_2)$ and $w = (w_1, w_2)$. On one hand,

$$T(v + w) = T(v_1 + w_1, v_2 + w_2) = (v_1 + w_1, v_2 + w_2, 5).$$

On the other hand,

$$T(v) + T(w) = (v_1, v_2, 5) + (w_1, w_2, 5) = (v_1 + w_1, v_2 + w_2, 10).$$

The third components differ, $5 \neq 10$, so $T(v + w) \neq T(v) + T(w)$ and $T$ is not a linear transformation. The same conclusion follows from $T(0,0) = (0,0,5) \neq (0,0,0)$, which violates the necessary condition $T(0) = 0$.
