---
id: "alin-slides-23-6a-rhkd-panjang-jarak-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - RHKD Panjang Jarak (23_6a)"
paper_slug: "alin-slides-23-6a-rhkd-panjang-jarak"
question_number: 4
question_label: "Latihan 1: bobot negatif"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/23_6a RHKD Panjang Jarak .pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the RHKD Panjang Jarak deck. Item 1 prints a worked answer, kept in the solution, while items 2 and 3 are left open."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 1: bobot negatif

1. Misalkan $\mathbf{u}$ dan $\mathbf{v}$ dua vektor di $\mathbb{R}^3$, didefinisikan:
$$f(\mathbf{u}, \mathbf{v}) = 3u_1v_1 + 2u_2v_2 - 5u_3v_3$$
Tunjukkan bahwa $f$ bukan hasil kali dalam.

2. Berikan fungsi yang $f(\mathbb{R}^4 \times \mathbb{R}^4) \to \mathbb{R}$ yang merupakan hasil kali titik berbobot.

3. Berikan fungsi yang $f(\mathbb{R}^4 \times \mathbb{R}^4) \to \mathbb{R}$ yang BUKAN merupakan hasil kali dalam.

## Hint

For item 1, a single vector that fails the positivity axiom is enough. For items 2 and 3, a weighted dot product is an inner product exactly when every weight is positive.

## Solution

1. Take $\mathbf{v} = (1, 1, 1)$. Then
   $$f(\mathbf{v}, \mathbf{v}) = 3 \cdot 1 \cdot 1 + 2 \cdot 1 \cdot 1 - 5 \cdot 1 \cdot 1 = 0$$
   even though $\mathbf{v} \neq \mathbf{0}$. The positivity axiom is not satisfied, so $f$ is not an inner product. In general, if any weight is negative, the function is not an inner product: choose $\mathbf{v}$ as the unit vector in that coordinate, and then $f(\mathbf{v}, \mathbf{v})$ is that negative weight.

2. For example $f(\mathbf{u}, \mathbf{v}) = 2u_1v_1 + u_2v_2 + 3u_3v_3 + u_4v_4$. Every weight is positive, which makes it a weighted dot product and an inner product on $\mathbb{R}^4$.

3. For example $f(\mathbf{u}, \mathbf{v}) = u_1v_1 + u_2v_2 + u_3v_3 - u_4v_4$. With $\mathbf{v} = (0, 0, 0, 1)$ we get $f(\mathbf{v}, \mathbf{v}) = -1 < 0$ even though $\mathbf{v} \neq \mathbf{0}$, so positivity fails.
