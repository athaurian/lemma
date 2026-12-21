---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 8
question_label: "Contoh 2.6"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Panjang, Jarak, Sudut, Proyeksi deck. No rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 2.6: jarak dua suku banyak

Berdasarakan definisi hasil kali dalam di $P^3$: $\langle \mathbf{p}, \mathbf{q} \rangle = a_0b_0 + 2a_1b_1 + 3a_2b_2 + a_3b_3$ dengan
$$\mathbf{p} = a_0 + a_1x + a_2x^2 + a_3x^3, \qquad \mathbf{q} = b_0 + b_1x + b_2x^2 + b_3x^3.$$

Jarak dari $\mathbf{p}$ ke $\mathbf{q}$ dengan $\mathbf{p} = 2 + x + x^3$ dan $\mathbf{q} = 1 + 3x + x^2$ dihitung sebagai berikut.

## Hint

Form $\mathbf{p}-\mathbf{q}$ first, then apply the weighted inner product with weights $1, 2, 3, 1$ to the coefficient vector of the difference.

## Solution

$$\mathbf{p} - \mathbf{q} = 1 - 2x - x^2 + x^3,$$
with coefficient vector $(1, -2, -1, 1)$. Then
$$d(\mathbf{p},\mathbf{q}) = \lVert \mathbf{p}-\mathbf{q} \rVert = \sqrt{\langle \mathbf{p}-\mathbf{q}, \mathbf{p}-\mathbf{q} \rangle} = \sqrt{1\cdot 1^2 + 2\cdot(-2)^2 + 3\cdot(-1)^2 + 1\cdot 1^2}.$$

The radicand is $1 + 8 + 3 + 1 = 13$, so
$$d(\mathbf{p},\mathbf{q}) = \sqrt{13}.$$

The slide prints the same chain ending in $\sqrt{13}$.
