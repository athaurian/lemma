---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 6
question_label: "Contoh 6"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 16)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 6: Fungsi bukan transformasi linier

5. Didefinisikan fungsi $T: \mathbb{R}^2 \to \mathbb{R}^3$

$$T: (v_1, v_2) \mapsto (v_1 v_2, 2v_1, 2v_1 + 3v_2)$$

Tunjukkan $T$ bukan transformasi linier.

Apa ciri-ciri fungsi dari $\mathbb{R}^m$ ke $\mathbb{R}^m$ yang merupakan transformasi linier dan yang bukan transformasi linier?

## Hint

Compare $T(2v)$ with $2T(v)$ for a vector whose two coordinates are both nonzero.

## Solution

Take $v = (1, 1)$. Then $T(v) = (1, 2, 5)$ and $2T(v) = (2, 4, 10)$, but $2v = (2, 2)$ gives

$$T(2v) = (4, 4, 10) \neq (2, 4, 10) = 2T(v).$$

Homogeneity fails, so $T$ is not linear. Additivity fails as well: $T(1, 1) = (1, 2, 5)$ while $T(1, 0) + T(0, 1) = (0, 2, 2) + (0, 0, 3) = (0, 2, 5)$.

Ciri-ciri: a function $T: \mathbb{R}^m \to \mathbb{R}^m$ is linear exactly when it is multiplication by an $m \times m$ matrix, $T(x) = Ax$. Concretely, every output component is a homogeneous linear combination of the input components, with no constant term and no products, powers, or other nonlinear expressions. It is not linear when an output component contains a constant, a product or power of the input variables, or a nonlinear function such as $\sin$.
