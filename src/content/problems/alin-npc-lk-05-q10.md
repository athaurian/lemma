---
id: "alin-npc-lk-05-q10"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 10
question_label: "B1"
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "SALAH"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Transformasi linear $T: P^{3} \to \mathbb{R}^{3}$ yang didefinisikan sebagai $T(ax^{3} + bx^{2} + cx + d) = (a, b, c + 2d)$ merupakan isomorfisma.

**Benar/Salah**

Alasan/penjelasan:

## Hint

An isomorphism must be both injective and surjective. Compare the dimensions of $P^{3}$ and $\mathbb{R}^{3}$, and look at the kernel.

## Solution

**SALAH.**

The map $T$ is linear, and it is onto: for any $(a,b,s) \in \mathbb{R}^{3}$, the polynomial $ax^{3} + bx^{2} + sx$ satisfies $T(ax^{3} + bx^{2} + sx) = (a,b,s)$.

However, $T$ is not one-to-one. $\dim P^{3} = 4$ while $\dim \mathbb{R}^{3} = 3$, so no linear map from $P^{3}$ to $\mathbb{R}^{3}$ can be injective. Concretely,
$$T(-2x + 1) = (0,\, 0,\, -2 + 2\cdot 1) = (0,0,0),$$
so $-2x + 1 \neq 0$ lies in the kernel. Since an isomorphism must be injective, the statement is false.
