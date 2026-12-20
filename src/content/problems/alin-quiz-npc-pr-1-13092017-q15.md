---
id: "alin-quiz-npc-pr-1-13092017-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 15
question_label: "B.10"
points: 3
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

10. [3] Jika A adalah matriks berordo mxn dan A(BA) terdefinisi, maka B adalah matriks berordo nxm

## Hint

Write down the shape of $BA$ first, then require the columns of $A$ to match the rows of $BA$.

## Solution

$A$ is $m \times n$. For $BA$ to be defined, $B$ must have $m$ columns, say $B$ is $p \times m$. Then $BA$ is $p \times n$.

For $A(BA)$ to be defined, the columns of $A$ (which is $n$) must equal the rows of $BA$ (which is $p$). Hence $p = n$, and $B$ is $n \times m$. The statement is **Benar** (true).