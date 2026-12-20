---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q130"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 26
question_label: "Concepts Test 26"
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
correct_choice: "T"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

If $0 \le a_n$ for all natural numbers $n$, and if $\sum_{n=1}^{\infty} a_n$ converges, then $\sum_{n=1}^{\infty}(-1)^n a_n$ converges.

## Hint

Check absolute convergence of the alternating series.

## Solution

True. Since $a_n \ge 0$,
$$\sum_{n=1}^{\infty}\left|(-1)^n a_n\right| = \sum_{n=1}^{\infty} a_n$$
converges. So $\sum(-1)^n a_n$ converges absolutely, and absolute convergence implies convergence.
