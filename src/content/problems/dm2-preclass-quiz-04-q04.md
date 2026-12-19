---
id: "dm2-preclass-quiz-04-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 04 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-04"
question_number: 4
question_label: "4"
points: 12.5
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "365"
  - "844"
  - "52"
  - "-1"
  - "31.5"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 04_ Attempt review.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (12.50/12.50)."
  - "Five numeric fill-ins, each the value of a5 for one recurrence. correct_choice lists them in printed order."
  - "Item 4 prints the range n > 1, which leaves a2 undefined. The official answer -1 corresponds to applying the recurrence also at n = 1."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Tentukan suku $a_5$ dari relasi rekurensi berikut.

| No. | Relasi rekurensi | Nilai $a_5$ |
| --- | --- | --- |
| 1 | $a_n = 2a_{n-1} + 3a_{n-2}$ untuk $n > 1$, dengan $a_0 = 1, a_1 = 5$ | [Blank] |
| 2 | $a_n = 3a_{n-1} + 2n$ untuk $n > 0$, dengan $a_0 = 2$ | [Blank] |
| 3 | $a_n = a_{n-1} + a_{n-3}$ untuk $n > 2$, dengan $a_0 = 1, a_1 = 11, a_2 = 20$ | [Blank] |
| 4 | $a_{n+1} = -2a_{n-1} + a_n$ untuk $n > 1$, dengan $a_0 = 0, a_1 = 1$ | [Blank] |
| 5 | $2a_n = 3a_{n-1} + (n + 1)$ untuk $n > 1$, dengan $a_0 = 1, a_1 = 3$ | [Blank] |

(Jika tidak bulat, tulis dalam format xx.x, contoh 15.5, atau 20.7, dst)

## Hint

Build each sequence forward from its initial values, substituting the previous terms one at a time until you reach $a_5$. For item 4, $a_2$ is needed before $a_3$.

## Solution

Each sequence is built forward by substituting earlier terms, for example $a_2 = 2(5) + 3(1) = 13$ for item 1 and $2a_5 = 3(19) + 6 = 63$ for item 5.

| Item | $a_0$ | $a_1$ | $a_2$ | $a_3$ | $a_4$ | $a_5$ |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 5 | 13 | 41 | 121 | 365 |
| 2 | 2 | 8 | 28 | 90 | 278 | 844 |
| 3 | 1 | 11 | 20 | 21 | 32 | 52 |
| 4 | 0 | 1 | 1 | -1 | -3 | -1 |
| 5 | 1 | 3 | 6 | 11 | 19 | 31.5 |

For item 4, the printed range $n > 1$ leaves $a_2$ undefined. Applying the recurrence at $n = 1$ as well gives the recorded answer $a_5 = -1$, and the table follows that reading.

## Rubric Notes

Point weight printed in the source: 12.50, attempt scored 12.50/12.50 (Question 4, state Correct).

Official correct answers, in printed order: 365, 844, 52, -1, 31.5.

All five values were re-checked with Python by iterating each recurrence.