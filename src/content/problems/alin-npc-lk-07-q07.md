---
id: "alin-npc-lk-07-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-07"
question_number: 7
question_label: "B1"
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK7 (tidak wajib dikumpulkan)/LK07_TL_Des2025.pdf (p. 8)"
has_diagram: false
---

## Problem

1. Komposisi dua transformasi linear selalu bersifat komutatif.

Benar/Salah

Alasan/penjelasan:

## Hint

Two linear maps commute only when their matrices commute. Look for a projection and a shear.

## Solution

**Salah.** Composition of linear transformations is not always commutative. Take $T_{1}(x,y) = (0,y)$ (projection onto the $y$-axis) and $T_{2}(x,y) = \left(x + \frac{3}{5}y,\ y\right)$ (shear in the $x$-direction). At $(3,2)$,
$$T_{1}(T_{2}(3,2)) = T_{1}\left(\frac{21}{5}, 2\right) = (0,2), \qquad T_{2}(T_{1}(3,2)) = T_{2}(0,2) = \left(\frac{6}{5}, 2\right),$$
so $T_{1} \circ T_{2} \neq T_{2} \circ T_{1}$. In matrix terms,
$$\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 3/5 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \neq \begin{bmatrix} 0 & 3/5 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 3/5 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}.$$
Composition is associative, and it is commutative exactly when the corresponding matrices commute.