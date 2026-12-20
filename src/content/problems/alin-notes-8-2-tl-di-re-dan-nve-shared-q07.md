---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 7
question_label: "Apakah TL"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah TL

• Didefinisikan $T \begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} \sin a \\ b - c \end{bmatrix}$

Buktikan bahwa $T$ bukan TL dengan menunjukkan salah satu dari dua syarat tidak dipenuhi.

## Hint

The sine function is not additive. Choose vectors in the first component to break $T(u + v) = T(u) + T(v)$ or $T(kv) = kT(v)$.

## Solution

Take $v = \begin{bmatrix} \pi/2 \\ 0 \\ 0 \end{bmatrix}$ and $k = 2$. Then

$$T(v) = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \qquad 2T(v) = \begin{bmatrix} 2 \\ 0 \end{bmatrix},$$

but $2v = \begin{bmatrix} \pi \\ 0 \\ 0 \end{bmatrix}$ gives

$$T(2v) = \begin{bmatrix} \sin \pi \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \neq 2T(v).$$

So $T$ does not preserve scalar multiplication and is not linear. The failure comes from the first component: in general $\sin(a_1 + a_2) \neq \sin a_1 + \sin a_2$, so it is not a linear combination of $a$, $b$, $c$.
