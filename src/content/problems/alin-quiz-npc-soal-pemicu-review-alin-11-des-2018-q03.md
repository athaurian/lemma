---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q03"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 3
question_label: "3"
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Dimensi ruang kolom matriks $4 \times 6$ adalah 2. Tentukan dimensi null($A$).

## Hint

Rank-nullity: the dimensions of the column space and the null space add up to the number of columns.

## Solution

For an $m \times n$ matrix $A$, the rank-nullity theorem gives

$$\dim \operatorname{Col}(A) + \dim \operatorname{Null}(A) = n.$$

Here $A$ is $4 \times 6$, so $n = 6$, and $\dim \operatorname{Col}(A) = \operatorname{rank}(A) = 2$. Hence

$$\dim \operatorname{Null}(A) = 6 - 2 = 4.$$