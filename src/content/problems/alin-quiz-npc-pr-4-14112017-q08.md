---
id: "alin-quiz-npc-pr-4-14112017-q08"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 8
question_label: "A.8"
points: 3
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

8. [3 poin] $\langle k\vec{u}, k\vec{v} \rangle = k^{2} \langle \vec{u}, \vec{v} \rangle$.

## Hint

Apply homogeneity in the first argument, then in the second, and use that $k$ is a real scalar.

## Solution

**Benar** (true) for a real inner product space. By homogeneity in each argument,

$$\langle k u, k v \rangle = k \langle u, k v \rangle = k \cdot k \langle u, v \rangle = k^{2} \langle u, v \rangle.$$

The step $k \langle u, k v \rangle = k^{2} \langle u, v \rangle$ uses homogeneity in the second argument, which holds for real scalars. If the scalar field were $\mathbb{C}$, the correct identity would be $\langle k u, k v \rangle = |k|^{2} \langle u, v \rangle$, so the printed formula relies on $k$ being real.
