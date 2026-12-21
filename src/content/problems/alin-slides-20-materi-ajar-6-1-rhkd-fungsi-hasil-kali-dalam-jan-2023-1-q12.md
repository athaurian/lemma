---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 12
question_label: "Latihan 1.1: bobot negatif"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Fungsi Hasil Kali Dalam deck. The slide prints the counterexample answer for item 1, which is reproduced in the solution."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 1.1: bobot negatif

1. Misalkan $\mathbf{u}$ dan $\mathbf{v}$ dua vektor di $\mathbb{R}^{3}$, didefinisikan:
   $$f(\mathbf{u}, \mathbf{v}) = 3u_1v_1 + 2u_2v_2 - 5u_3v_3$$
   Tunjukkan bahwa $f$ bukan hasil kali dalam.
2. Berikan fungsi yang $f(\mathbb{R}^{4}\times\mathbb{R}^{4}) \to \mathbb{R}$ yang merupakan hasil kali titik berbobot.
3. Berikan fungsi yang $f(\mathbb{R}^{4}\times\mathbb{R}^{4}) \to \mathbb{R}$ yang BUKAN merupakan hasil kali dalam.

## Hint

For item 1 find a nonzero vector $\mathbf{v}$ with $f(\mathbf{v},\mathbf{v}) = 0$, which breaks the positivity axiom. For items 2 and 3 use weights and decide their signs.

## Solution

1. Take $\mathbf{v} = (1, 1, 1)$, as on the slide. Then
   $$f(\mathbf{v}, \mathbf{v}) = 3\cdot1\cdot1 + 2\cdot1\cdot1 - 5\cdot1\cdot1 = 0,$$
   although $\mathbf{v} \neq \mathbf{0}$. Axiom 4 fails, so $f$ is not an inner product. In general a negative weight breaks positivity.
2. A weighted dot product with positive weights on $\mathbb{R}^4$:
   $$f(\mathbf{u}, \mathbf{v}) = u_1v_1 + 2u_2v_2 + 3u_3v_3 + 4u_4v_4$$.
3. A function on $\mathbb{R}^4 \times \mathbb{R}^4$ that is not an inner product:
   $$g(\mathbf{u}, \mathbf{v}) = -u_1v_1 + u_2v_2 + u_3v_3 + u_4v_4.$$
   For $\mathbf{u} = (1,0,0,0)$ we get $g(\mathbf{u}, \mathbf{u}) = -1 < 0$, so positivity fails.
