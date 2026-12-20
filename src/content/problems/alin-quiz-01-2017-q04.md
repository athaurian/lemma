---
id: "alin-quiz-01-2017-q04"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-01-2017-kelas-ac"
question_number: 4
question_label: "I.4"
points: 4
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "{(1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 1, 0), (0, 0, 0, 1)}"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas A_C.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas A_C.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Kamis 12 Oktober 2017)."
---

## Problem

4. [4] Contoh himpunan bebas linier yang terdiri atas 4 vektor di $\mathbb{R}^4$ adalah [Blank].

## Hint

The standard basis is the simplest example. A set is linearly independent when the only combination giving the zero vector is the trivial one.

## Solution

Take the standard basis

$$\{(1,0,0,0),\ (0,1,0,0),\ (0,0,1,0),\ (0,0,0,1)\}.$$

If $c_1(1,0,0,0) + c_2(0,1,0,0) + c_3(0,0,1,0) + c_4(0,0,0,1) = (0,0,0,0)$, then $(c_1,c_2,c_3,c_4) = (0,0,0,0)$, so the set is linearly independent. It also spans $\mathbb{R}^4$, although spanning is not required by the question.

## Rubric Notes

Official answer (verbatim from the rubric):

$$\{(1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 1, 0), (0, 0, 0, 1)\}$$

Point weight printed in the source: [4]. Re-checked with SymPy: the four vectors form a rank 4 matrix.
