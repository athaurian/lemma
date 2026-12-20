---
id: "alin-quiz-01-2017-q14"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linier (Kelas B)"
paper_slug: "alin-quiz-01-2017-kelas-b"
question_number: 4
question_label: "I.4"
points: 4
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "{(1, 0, 0, 0, 0), (2, 0, 0, 0, 0), (0, 0, 1, 0, 0), (0, 0, 0, 1, 0)}"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas B.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas B.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Kamis 12 Oktober 2017)."
---

## Problem

4. [4] Contoh himpunan bergantung linier yang terdiri atas 4 vektor di $\mathbb{R}^5$ adalah [Blank].

## Hint

A set is linearly dependent as soon as one vector is a scalar multiple of another, so it is enough to include two parallel vectors.

## Solution

Take

$$\{(1,0,0,0,0),\ (2,0,0,0,0),\ (0,0,1,0,0),\ (0,0,0,1,0)\}.$$

Since $(2,0,0,0,0) = 2(1,0,0,0,0)$, we have the nontrivial combination

$$2(1,0,0,0,0) - (2,0,0,0,0) + 0 + 0 = (0,0,0,0,0),$$

so the set is linearly dependent.

## Rubric Notes

Official answer (verbatim from the rubric):

$$\{(1, 0, 0, 0, 0), (2, 0, 0, 0, 0), (0, 0, 1, 0, 0), (0, 0, 0, 1, 0)\}$$

Point weight printed in the source: [4]. Re-checked with SymPy: the four vectors span a rank 3 matrix, so they are dependent.
