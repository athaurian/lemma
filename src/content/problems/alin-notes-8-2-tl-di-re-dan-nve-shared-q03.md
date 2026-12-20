---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 3
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 3: Transformasi linier

3. Didefinisikan fungsi $T: \mathbb{R}^3 \to \mathbb{R}^2$

$$T: \begin{bmatrix} a \\ b \\ c \end{bmatrix} \mapsto \begin{bmatrix} 2a + b + c \\ 3b \end{bmatrix}$$

Bukti: $\mathbf{a} = \begin{bmatrix} a_1 \\ b_1 \\ c_1 \end{bmatrix}$, $\mathbf{b} = \begin{bmatrix} a_2 \\ b_2 \\ c_2 \end{bmatrix}$, $\mathbf{a} + \mathbf{b} = \begin{bmatrix} a_1 + a_2 \\ b_1 + b_2 \\ c_1 + c_2 \end{bmatrix}$, $k\mathbf{a} = \begin{bmatrix} ka_1 \\ kb_1 \\ kc_1 \end{bmatrix}$

Lanjutkan....

## Hint

Apply $T$ to $\mathbf{a} + \mathbf{b}$ and $k\mathbf{a}$ component by component, then regroup the result into $T(\mathbf{a}) + T(\mathbf{b})$ and $kT(\mathbf{a})$.

## Solution

Write $\mathbf{a} = (a_1, b_1, c_1)$ and $\mathbf{b} = (a_2, b_2, c_2)$.

$$T(\mathbf{a} + \mathbf{b}) = \begin{bmatrix} 2(a_1 + a_2) + (b_1 + b_2) + (c_1 + c_2) \\ 3(b_1 + b_2) \end{bmatrix}$$

$$= \begin{bmatrix} (2a_1 + b_1 + c_1) + (2a_2 + b_2 + c_2) \\ 3b_1 + 3b_2 \end{bmatrix} = T(\mathbf{a}) + T(\mathbf{b})$$

For a scalar $k$:

$$T(k\mathbf{a}) = \begin{bmatrix} 2ka_1 + kb_1 + kc_1 \\ 3kb_1 \end{bmatrix} = k\begin{bmatrix} 2a_1 + b_1 + c_1 \\ 3b_1 \end{bmatrix} = kT(\mathbf{a})$$

Both conditions hold, so $T$ is a linear transformation.
