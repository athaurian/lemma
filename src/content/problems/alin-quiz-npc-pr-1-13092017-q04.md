---
id: "alin-quiz-npc-pr-1-13092017-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 4
question_label: "A.4"
points: 3
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'SPL belum bisa ditentukan dengan pasti apakah punya solusi tunggal, tak hingga banyak solusi, atau tidak punya solusi.'
  - key: 'b'
    text: 'SPL tersebut adalah SPL yang underdetermined.'
  - key: 'c'
    text: 'Bentuk EBT dari A adalah matriks identitas.'
  - key: 'd'
    text: 'SPL tersebut inkonsisten.'
correct_choice: 'a'
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

4. [3] Sebuah SPL dengan 5 persamaan dan 3 unknown direpresentasikan dengan persamaan matriks $A\mathbf{x} = \mathbf{b}$. Berikut ini pernyataan yang benar terkait informasi tersebut adalah:

a. SPL belum bisa ditentukan dengan pasti apakah punya solusi tunggal, tak hingga banyak solusi, atau tidak punya solusi.

b. SPL tersebut adalah SPL yang underdetermined.

c. Bentuk EBT dari A adalah matriks identitas.

d. SPL tersebut inkonsisten.

## Hint

Count the pivots: the EBT of $A$ has at most one leading one per row, and never more leading ones than columns. What does that bound allow and what does it forbid?

## Solution

Here $A$ is $5 \times 3$, so the system has more equations than unknowns.

- a is correct: with 3 unknowns, the EBT of $A$ has at most 3 leading ones, so the system may have a unique solution (3 pivots, no zero row of the form $0 = c$), infinitely many solutions (fewer than 3 pivots, consistent), or no solution (a row $0 = c$ with $c \neq 0$).
- b is wrong: 5 equations for 3 unknowns is overdetermined, not underdetermined.
- c is wrong: the EBT of a $5 \times 3$ matrix can never be an identity matrix, which is square.
- d is wrong: inconsistency is possible but not forced. For example $A$ with three independent rows and $\mathbf{b} = 0$ is consistent.

Hence a.