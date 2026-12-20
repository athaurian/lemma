---
id: "alin-quiz-npc-pr-4-14112017-q03"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "PR 4 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-4-14112017"
question_number: 3
question_label: "A.3"
points: 3
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 4_14112017.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

3. [3 poin] Hasil kali titik adalah hasil kali dalam berbobot di mana semua bobot bernilai 1.

## Hint

Write the weighted inner product as $\langle u, v \rangle_w = \sum_i w_i u_i v_i$ with $w_i > 0$ and substitute $w_i = 1$.

## Solution

**Benar** (true). A weighted inner product on $\mathbb{R}^{n}$ is

$$\langle u, v \rangle_w = \sum_{i=1}^{n} w_i u_i v_i \qquad \text{dengan } w_i > 0.$$

Taking $w_i = 1$ for every $i$ gives $\langle u, v \rangle_w = \sum_i u_i v_i = u \cdot v$, the ordinary dot product. The axioms hold for every choice of positive weights: symmetry is clear, linearity follows from distributivity of the sum, and

$$\langle u, u \rangle_w = \sum_i w_i u_i^{2} \ge 0,$$

with equality only when every $u_i = 0$ since all $w_i > 0$. So the dot product is exactly the weighted inner product with all weights equal to $1$.
