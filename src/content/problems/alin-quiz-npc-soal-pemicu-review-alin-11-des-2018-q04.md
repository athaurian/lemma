---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q04"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 4
question_label: "4"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Berikan contoh fungsi di $\mathbb{R}^3$ yang bukan merupakan hasil kali dalam. Jelaskan.

## Hint

An inner product must be positive definite. Look for a bilinear, symmetric formula that gives zero on some nonzero vector.

## Solution

Define, for $\mathbf{u} = (u_1, u_2, u_3)$ and $\mathbf{v} = (v_1, v_2, v_3)$,

$$\langle \mathbf{u}, \mathbf{v} \rangle = u_1v_1 + u_2v_2.$$

This function is symmetric and linear in each argument, so it satisfies all the axioms of an inner product except positive definiteness. Indeed, for $\mathbf{e}_3 = (0, 0, 1) \neq \mathbf{0}$,

$$\langle \mathbf{e}_3, \mathbf{e}_3 \rangle = 0^2 + 0^2 = 0,$$

while an inner product requires $\langle \mathbf{v}, \mathbf{v} \rangle > 0$ for every $\mathbf{v} \neq \mathbf{0}$. Therefore this function is not an inner product on $\mathbb{R}^3$.