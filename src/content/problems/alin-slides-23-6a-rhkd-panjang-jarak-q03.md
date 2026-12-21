---
id: "alin-slides-23-6a-rhkd-panjang-jarak-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - RHKD Panjang Jarak (23_6a)"
paper_slug: "alin-slides-23-6a-rhkd-panjang-jarak"
question_number: 3
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/23_6a RHKD Panjang Jarak .pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the RHKD Panjang Jarak deck. The proof continues on page 26, where axiom 4 is left as an exercise."
  - "The printed proof on page 26 has two slips: axiom 2 is written as `<(u, v), w>` instead of `<(u + v), w>`, and the conclusion is written as `<(u, w), (v, w)>` without the plus sign. The solution here is corrected."
  - "Academic year and term are not printed on the slides."
---

## Problem

Hasil kali dalam berbobot

Contoh 1:

Jika $\mathbf{u}$ dan $\mathbf{v}$ dua vektor di $\mathbb{R}^3$, didefinisikan:
$$\langle \mathbf{u}, \mathbf{v} \rangle = 3u_1v_1 + 2u_2v_2 + 5u_3v_3$$

Diselidiki apakah 4 aksioma berikut dipenuhi.

1. $\langle \mathbf{u}, \mathbf{v} \rangle = \langle \mathbf{v}, \mathbf{u} \rangle$
2. $\langle (\mathbf{u} + \mathbf{v}), \mathbf{w} \rangle = \langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle$
3. $\langle k\mathbf{u}, \mathbf{v} \rangle = k\langle \mathbf{u}, \mathbf{v} \rangle$
4. $\langle \mathbf{v}, \mathbf{v} \rangle \ge 0$ dengan $\langle \mathbf{v}, \mathbf{v} \rangle = 0$ jika dan hanya jika $\mathbf{v} = \mathbf{0}$

## Hint

Check each axiom by expanding the definition into coordinates. For the fourth, write $\langle \mathbf{v}, \mathbf{v} \rangle$ as a sum of positive multiples of squares.

## Solution

Write $\langle \mathbf{u}, \mathbf{v} \rangle = 3u_1v_1 + 2u_2v_2 + 5u_3v_3$.

1. Symmetry: $\langle \mathbf{u}, \mathbf{v} \rangle = 3u_1v_1 + 2u_2v_2 + 5u_3v_3 = 3v_1u_1 + 2v_2u_2 + 5v_3u_3 = \langle \mathbf{v}, \mathbf{u} \rangle$.
2. Additivity: $\langle \mathbf{u} + \mathbf{v}, \mathbf{w} \rangle = 3(u_1 + v_1)w_1 + 2(u_2 + v_2)w_2 + 5(u_3 + v_3)w_3 = (3u_1w_1 + 2u_2w_2 + 5u_3w_3) + (3v_1w_1 + 2v_2w_2 + 5v_3w_3) = \langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle$.
3. Homogeneity: $\langle k\mathbf{u}, \mathbf{v} \rangle = 3(ku_1)v_1 + 2(ku_2)v_2 + 5(ku_3)v_3 = k(3u_1v_1 + 2u_2v_2 + 5u_3v_3) = k\langle \mathbf{u}, \mathbf{v} \rangle$.
4. Positivity: $\langle \mathbf{v}, \mathbf{v} \rangle = 3v_1^2 + 2v_2^2 + 5v_3^2 \ge 0$ because every term is a nonnegative multiple of a square. The sum is zero exactly when $v_1 = v_2 = v_3 = 0$, that is, when $\mathbf{v} = \mathbf{0}$.

All four axioms are satisfied, so the function is an inner product on $\mathbb{R}^3$. It is a weighted dot product with weights $3$, $2$, and $5$.
