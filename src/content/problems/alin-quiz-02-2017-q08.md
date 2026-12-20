---
id: "alin-quiz-02-2017-q08"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-02-2017-kelas-ac"
question_number: 8
question_label: "III.2"
points: 5
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
---

## Problem

2. [5] Buktikan bahwa $T : (v_1, v_2) \mapsto (v_2, 2v_1 + v_2, 0)$ adalah transformasi linier.

## Hint

Check the two defining properties: additivity $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$ and homogeneity $T(k\mathbf{u}) = kT(\mathbf{u})$.

## Solution

Let $\mathbf{u} = (u_1, u_2)$ and $\mathbf{v} = (v_1, v_2)$.

Additivity:

$$T(\mathbf{u} + \mathbf{v}) = T(u_1 + v_1, u_2 + v_2) = (u_2 + v_2,\ 2(u_1 + v_1) + u_2 + v_2,\ 0)$$

$$= (u_2 + v_2,\ 2u_1 + u_2 + 2v_1 + v_2,\ 0) = (u_2,\ 2u_1 + u_2,\ 0) + (v_2,\ 2v_1 + v_2,\ 0) = T(\mathbf{u}) + T(\mathbf{v}).$$

Homogeneity:

$$T(k\mathbf{u}) = T(ku_1, ku_2) = (ku_2,\ 2ku_1 + ku_2,\ 0) = k(u_2,\ 2u_1 + u_2,\ 0) = kT(\mathbf{u}).$$

Both properties hold for all $\mathbf{u}, \mathbf{v}$ and scalars $k$, so $T$ is a linear transformation.

## Rubric Notes

Official proof (verbatim from the rubric, math in KaTeX). Misal $\mathbf{u} = (u_1, u_2)$ dan $\mathbf{v} = (v_1, v_2)$.

Pembuktian sifat $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$:

$$T(\mathbf{u} + \mathbf{v}) = T(u_1 + v_1, u_2 + v_2) = (u_2 + v_2, 2(u_1 + v_1) + u_2 + v_2, 0)$$

$$= (u_2 + v_2, 2u_1 + u_2 + 2v_1 + v_2, 0) = (u_2, 2u_1 + u_2, 0) + (v_2, 2v_1 + v_2, 0) = T(\mathbf{u}) + T(\mathbf{v})$$

Pembuktian sifat $T(k\mathbf{u}) = kT(\mathbf{u})$:

$$T(k\mathbf{u}) = T(k(u_1, u_2)) = T(ku_1, ku_2) = (ku_2, 2ku_1 + ku_2, 0) = (k(u_2), k(2u_1 + u_2), 0) = k(u_2, 2u_1 + u_2, 0) = kT(\mathbf{u})$$

Printed conclusion (verbatim): $\therefore$ Karena T memenuhi kedua sifat, dapat disimpulkan bahwa T merupakan transformasi linier

Point weight printed in the source: [5]. No per-step grading breakdown is printed.
