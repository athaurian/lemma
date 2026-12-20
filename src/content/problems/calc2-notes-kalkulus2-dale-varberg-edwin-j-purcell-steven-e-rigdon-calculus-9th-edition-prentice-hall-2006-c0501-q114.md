---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q114"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 10
question_label: "Concepts Test 10"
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

If $\sum_{n=1}^{\infty} a_n$ converges, so does $\sum_{n=1}^{\infty} a_n^2$.

## Hint

Convergence of a series does not control the signs. Try an alternating series whose absolute values are just barely summable.

## Solution

False. Take $a_n = \frac{(-1)^n}{\sqrt{n}}$. The series $\sum_{n=1}^{\infty}\frac{(-1)^n}{\sqrt{n}}$ converges by the alternating series test, but
$$a_n^2 = \frac{1}{n},$$
so $\sum_{n=1}^{\infty} a_n^2$ is the harmonic series, which diverges.
