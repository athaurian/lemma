---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q128"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 24
question_label: "Concepts Test 24"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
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

If $\sum_{n=1}^{\infty} a_n$ converges, then $\sum_{n=1}^{\infty}(-1)^n a_n$ converges.

## Hint

Take a convergent alternating series and multiply its terms by $(-1)^n$.

## Solution

False. Take $a_n = \frac{(-1)^n}{\sqrt{n}}$. Then $\sum a_n$ converges by the alternating series test. But
$$(-1)^n a_n = \frac{1}{\sqrt{n}},$$
so $\sum (-1)^n a_n = \sum \frac{1}{\sqrt{n}}$ is a $p$-series with $p = \frac{1}{2} \le 1$, which diverges.
