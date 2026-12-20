---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 2
question_label: "Latihan"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 9)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The Latihan refers to Soal 2a-2d on pages 5-8, whose definitions are quoted in the Problem section so the entry is self-contained."
---

## Problem

Latihan

• Pada Soal 2a - 2d $T$ adalah fungsi (transformasi) $T: P^2 \to P^3$, perhatikan pola TL dan bukan TL. Sebutkan ciri-ciri transformasi linear dan fungsi yang bukan transformasi linear.

• Buatlah contoh-contoh lain

Pada Soal 2a - 2d:

2a. $T: P^2 \to P^3$. Untuk $v = a_0 + a_1 x + a_2 x^2 \in P^2$ didefinisikan $T(v) = a_1 x^2 + a_2 x^3$.

2b. $T: P^2 \to P^3$, $T(a + bx + cx^2) = 2b + (a - b)x + (2b - 3c)x^3$.

2c. $T: P^2 \to P^3$, $T(a + bx + cx^2) = 5 + 2a + (a - b)x + cx^3$.

2d. $T: P^2 \to P^3$, $T(a + bx + cx^2) = 2ab + (a - b)x + cx^3$.

## Hint

Write each image as a vector of coefficients. A map is linear exactly when every output coefficient is a linear combination of the input coefficients, with no constant term and no products or powers.

## Solution

A function $T: V \to W$ is a linear transformation if and only if $T(u + v) = T(u) + T(v)$ and $T(ku) = kT(u)$ for all vectors and scalars. Equivalently $T(0) = 0$ and every output component is a linear combination of the input coordinates.

Write the input as $(a, b, c)$ for $a + bx + cx^2$:

- 2a: $T(v) = 0 + 0x + a_1 x^2 + a_2 x^3$, whose coefficients $(0, 0, a_1, a_2)$ are linear in $(a_0, a_1, a_2)$. Linear.
- 2b: the coefficients $(2b, a - b, 0, 2b - 3c)$ are linear in $(a, b, c)$. Linear.
- 2c: the constant term is $5$, independent of the input, so $T(0) = 5 \neq 0$. Not linear.
- 2d: the first coefficient is $2ab$, a product of two input coordinates. Not linear: with $v = 1 + x$, $T(v) = 2$, while $T(2v) = T(2 + 2x) = 8 \neq 4 = 2T(v)$.

Ciri-ciri: a linear transformation has $T(0) = 0$ and each output component is a homogeneous linear combination of the inputs (a matrix product $Ax$). A function is not linear when it has a nonzero constant term or a nonlinear expression such as a product, a power, or a trigonometric function of the input.

Contoh lain:

- Linear: $T: \mathbb{R}^2 \to \mathbb{R}^2$, $T(x, y) = (2x - y, x + 3y)$.
- Bukan linear: $T: \mathbb{R}^2 \to \mathbb{R}$, $T(x, y) = x^2 + y$.
- Bukan linear: $T: \mathbb{R} \to \mathbb{R}$, $T(x) = x + 1$.
