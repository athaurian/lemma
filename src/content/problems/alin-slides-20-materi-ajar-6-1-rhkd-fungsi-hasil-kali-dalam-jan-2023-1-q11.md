---
id: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Fungsi Hasil Kali Dalam (Materi Ajar 6_1, Jan 2023)"
paper_slug: "alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1"
question_number: 11
question_label: "Contoh: hasil kali dalam berbobot"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-20-materi-ajar-6-1-rhkd-fungsi-hasil-kali-dalam-jan-2023-1-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/20_Materi Ajar 6_1 RHKD Fungsi Hasil Kali Dalam Jan 2023 (1).pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the Fungsi Hasil Kali Dalam deck. The proof continues on page 31, where axiom 4 is left as an exercise."
  - "Academic year and term are not printed on the slides."
---

## Problem

Hasil kali dalam di $\mathbb{R}^{n}$ selain hasil kali titik: hasil kali dalam berbobot

Jika $\mathbf{u}$ dan $\mathbf{v}$ dua vektor di $\mathbb{R}^{3}$, didefinisikan:
$$\langle \mathbf{u}, \mathbf{v} \rangle = 3u_1v_1 + 2u_2v_2 + 5u_3v_3$$

Diselidiki apakah 4 aksioma berikut dipenuhi.

1. $\langle \mathbf{u}, \mathbf{v} \rangle = \langle \mathbf{v}, \mathbf{u} \rangle$
2. $\langle (\mathbf{u}+\mathbf{v}), \mathbf{w} \rangle = \langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle$
3. $\langle k\mathbf{u}, \mathbf{v} \rangle = k\langle \mathbf{u}, \mathbf{v} \rangle$
4. $\langle \mathbf{v}, \mathbf{v} \rangle > 0$ dengan $\langle \mathbf{v}, \mathbf{v} \rangle = 0$ jika dan hanya jika $\mathbf{v} = 0$

## Hint

Check each axiom by expanding the definition into $3u_1v_1 + 2u_2v_2 + 5u_3v_3$. For the fourth, write $\langle \mathbf{v}, \mathbf{v} \rangle$ as a sum of positive multiples of squares.

## Solution

Write $\langle \mathbf{u}, \mathbf{v} \rangle = 3u_1v_1 + 2u_2v_2 + 5u_3v_3$.

1. Symmetry: $\langle \mathbf{u}, \mathbf{v} \rangle = 3u_1v_1 + 2u_2v_2 + 5u_3v_3 = 3v_1u_1 + 2v_2u_2 + 5v_3u_3 = \langle \mathbf{v}, \mathbf{u} \rangle$.
2. Additivity: since $\mathbf{u}+\mathbf{v} = (u_1+v_1, u_2+v_2, u_3+v_3)$,
   $$\langle \mathbf{u}+\mathbf{v}, \mathbf{w} \rangle = 3(u_1+v_1)w_1 + 2(u_2+v_2)w_2 + 5(u_3+v_3)w_3.$$
   Expanding and regrouping,
   $$= (3u_1w_1 + 2u_2w_2 + 5u_3w_3) + (3v_1w_1 + 2v_2w_2 + 5v_3w_3) = \langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle$$.
3. Homogeneity: $\langle k\mathbf{u}, \mathbf{v} \rangle = 3(ku_1)v_1 + 2(ku_2)v_2 + 5(ku_3)v_3 = k(3u_1v_1 + 2u_2v_2 + 5u_3v_3) = k\langle \mathbf{u}, \mathbf{v} \rangle$.
4. Positivity: $\langle \mathbf{v}, \mathbf{v} \rangle = 3v_1^2 + 2v_2^2 + 5v_3^2$. Each term is nonnegative and the coefficients are positive, so the sum is $\ge 0$. It is zero only when $3v_1^2 = 2v_2^2 = 5v_3^2 = 0$, that is, $v_1 = v_2 = v_3 = 0$, so $\mathbf{v} = \mathbf{0}$. For $\mathbf{v} \neq \mathbf{0}$ at least one square is positive and $\langle \mathbf{v}, \mathbf{v} \rangle > 0$.

All four axioms hold, so the function is an inner product on $\mathbb{R}^3$. It is a weighted dot product with weights $3$, $2$, and $5$.
