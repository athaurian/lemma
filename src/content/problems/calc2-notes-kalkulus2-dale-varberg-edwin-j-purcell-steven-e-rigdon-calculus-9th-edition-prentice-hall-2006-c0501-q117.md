---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q117"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 13
question_label: "Concepts Test 13"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "F"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

If a series $\sum a_n$ diverges, then its sequence of partial sums is unbounded.

## Hint

Divergence only means the partial sums do not converge. They may oscillate while staying bounded.

## Solution

False. Take $a_n = (-1)^n$. The partial sums are
$$S_1 = -1, \quad S_2 = 0, \quad S_3 = -1, \quad S_4 = 0, \quad \ldots$$
which stay bounded between $-1$ and $0$. Yet the series diverges, since its terms do not tend to $0$. So a divergent series can have a bounded sequence of partial sums.
