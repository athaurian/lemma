---
id: "alin-quiz-npc-pr-1-13092017-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 10
question_label: "B.5"
points: 3
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-1-13092017-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Read as: every diagonal entry of the 7x7 diagonal matrix is a nonzero entry equal to 2. If a diagonal entry could be 0 the trace would be smaller."
---

## Problem

5. [3] Trace dari matriks diagonal berordo 7x7 di mana semua elemen tidak nol-nya adalah 2 adalah 14.

## Hint

The trace sums the diagonal entries, and a diagonal matrix has no nonzero entries off the diagonal.

## Solution

For a $7 \times 7$ diagonal matrix the trace is the sum of its 7 diagonal entries. Under the intended reading that each diagonal entry is a nonzero entry equal to 2, the trace is

$$7 \cdot 2 = 14.$$

Hence the statement is **Benar** (true). Strictly, if one allowed a zero diagonal entry the trace would be smaller, so the answer relies on all seven diagonal entries being 2.