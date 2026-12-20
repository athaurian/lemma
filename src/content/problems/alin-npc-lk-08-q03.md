---
id: "alin-npc-lk-08-q03"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 3-4)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 3-4)"
has_diagram: false
has_illegible: false
rubric_typo_suspected: true
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

a. $T : \mathbb{R}^2 \to \mathbb{R}^3$, dengan $T(x,y) = (x^2, 1, xy)$

Bukti

b. Silakan cari fungsi lain yang bukan transformasi linear

c. Silakan cari fungsi lain yang bukan transformasi linear

## Hint

A single counterexample to either linearity condition is enough. Try small vectors and compare $T(\mathbf{u} + \mathbf{v})$ with $T(\mathbf{u}) + T(\mathbf{v})$.

## Solution

a. Take $\mathbf{u} = (1,1)$, $\mathbf{v} = (1,2)$ and $k = 2$. Then

$$T(\mathbf{u}) + T(\mathbf{v}) = (1,1,1) + (1,1,2) = (2,2,3),$$

while

$$T(\mathbf{u} + \mathbf{v}) = T(2,3) = (4,1,6),$$

so $T(\mathbf{u} + \mathbf{v}) \neq T(\mathbf{u}) + T(\mathbf{v})$. Also

$$T(k\mathbf{u}) = T(2,2) = (4,1,4), \qquad kT(\mathbf{u}) = 2(1,1,1) = (2,2,2),$$

so $T(k\mathbf{u}) \neq kT(\mathbf{u})$. Hence $T$ is not a linear transformation.

b. For example $F : \mathbb{R}^2 \to \mathbb{R}^2$ with $F(x,y) = (x + 1, y)$, since $F(0,0) = (1,0) \neq (0,0)$.

c. For example $G : \mathbb{R} \to \mathbb{R}$ with $G(x) = x^2$, since $G(1+1) = 4 \neq 1 + 1 = G(1) + G(1)$.

## Rubric Notes

Official answer key (Pembahasan LK 8, pp. 3-4), verbatim:

> Misalkan $\mathbf{u} = (1,1)$, $\mathbf{v} = (1,2)$, dan $k = 2$,
>
> $$T(\mathbf{u}) + T(\mathbf{v}) = T(1,1) + T(1,2) = (1,1,1) + (1,1,2) = (2,2,3)$$
>
> $$T(\mathbf{u} + \mathbf{v}) = T(1 + 1, 1 + 2) = T(2,3) = (4,1,6)$$
>
> Kita dapatkan $T(\mathbf{u} + \mathbf{v}) \neq T(\mathbf{u}) + T(\mathbf{v})$
>
> $$T(k\mathbf{u}) = T(2,2) = (2,1,2)$$
>
> $$kT(\mathbf{u}) = 2T(1,1) = 2T(1,1,1) = (2,2,2)$$
>
> Kita dapatkan $T(k\mathbf{u}) \neq kT(\mathbf{u})$
>
> $T$ bukan transformasi linear karena $T$ tidak memenuhi dua syarat transformasi linear

[Verification Note: The printed value $T(2,2) = (2,1,2)$ is wrong: $(2,2)$ gives $(2^2, 1, 2 \cdot 2) = (4,1,4)$, as checked with SymPy. The printed intermediate $2T(1,1,1)$ also repeats $T$ on a three-entry vector that is not in the domain of $T$. The conclusion $T(k\mathbf{u}) \neq kT(\mathbf{u})$ still holds, since $(4,1,4) \neq (2,2,2)$.]
