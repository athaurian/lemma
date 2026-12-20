---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q01"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 1
question_label: "1"
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Tentukan basis ruang vektor $V$ yang terdiri dari vektor-vektor pada garis $y = 2x$.

## Hint

A line through the origin is a subspace. Write a general point on it as a scalar multiple of one vector.

## Solution

A vector on the line has the form

$$(x, y) = (t, 2t) = t(1, 2), \quad t \in \mathbb{R},$$

so $V = \operatorname{span}\{(1, 2)\}$. The single vector $(1, 2)$ is nonzero, hence linearly independent, so $\{(1, 2)\}$ is a basis of $V$ and $\dim V = 1$.