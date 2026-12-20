---
id: "alin-quiz-npc-pr-3-091017-1-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 18
question_label: "C.4"
points: 6
language: "id"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
correct_choice: "Bukan ruang vektor"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

4. [6] Diberikan himpunan $S = \{(a, b) \mid a, b \in \mathbb{R}\}$ dilengkapi dengan definisi penjumlahan seperti di ruang vektor $\mathbb{R}^{2}$, dan definisi perkalian skalar seperti berikut $k(a, b) = ((ka) + 1, kb)$ di mana $k$ adalah skalar. Tentukan apakah himpunan ini merupakan ruang vektor atau bukan. Jelaskan alasan Anda.

## Hint

Test the scalar-multiplication axioms, starting with the simplest one: $1 \cdot (a, b)$ should equal $(a, b)$.

## Solution

**No, $S$ with these operations is not a vector space.**

With the usual addition, $(S, +)$ is the abelian group $\mathbb{R}^2$, so all the addition axioms are satisfied. The scalar multiplication, however, violates the axioms.

1. *Unit law.* For $(1, 1) \in S$,

$$1 \cdot (1, 1) = ((1)(1) + 1, (1)(1)) = (2, 1) \neq (1, 1).$$

2. *Distributivity over scalar addition.* With $k = l = 1$ and $(a,b) = (1,1)$:

$$(1+1)(1,1) = 2(1,1) = (3, 2),$$

while

$$1(1,1) + 1(1,1) = (2,1) + (2,1) = (4, 2).$$

Since $(3,2) \neq (4,2)$, the axiom $(k+l)(a,b) = k(a,b) + l(a,b)$ fails.

For arbitrary scalars $k$ and $l$, $(k+l)(a,b) = ((k+l)a + 1, (k+l)b)$ while $k(a,b) + l(a,b) = ((k+l)a + 2, (k+l)b)$, so the two sides always differ in the first coordinate. Hence $S$ is not a vector space.
