---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q19"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 19
question_label: "19"
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Berikan contoh isomorphisma dari ruang vektor ke ruang vektor lain yang berbeda.

## Hint

Two vector spaces of the same finite dimension are isomorphic. Match a polynomial with its coefficient vector.

## Solution

Take $T: P^2 \to \mathbb{R}^3$ defined by

$$T(a_0 + a_1x + a_2x^2) = (a_0, a_1, a_2).$$

It is a linear transformation: $T(p + q) = T(p) + T(q)$ and $T(cp) = c\,T(p)$ hold coefficient by coefficient.

It is one-to-one: if $T(a_0 + a_1x + a_2x^2) = (0, 0, 0)$, then $a_0 = a_1 = a_2 = 0$, so the polynomial is zero and $\operatorname{ker}(T) = \{0\}$.

It is onto: every $(b_0, b_1, b_2) \in \mathbb{R}^3$ equals $T(b_0 + b_1x + b_2x^2)$.

Hence $T$ is an isomorphism, with inverse $T^{-1}(b_0, b_1, b_2) = b_0 + b_1x + b_2x^2$. Both spaces have dimension 3, and any two vector spaces of the same finite dimension are isomorphic, so the same argument works for $M^{2\times2} \to \mathbb{R}^4$ or $P^3 \to \mathbb{R}^4$.