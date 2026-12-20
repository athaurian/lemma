---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q118"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 14
question_label: "Concepts Test 14"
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

If $0 \le a_n \le b_n$ for all natural numbers $n$, and if $\sum_{n=1}^{\infty} b_n$ diverges, then $\sum_{n=1}^{\infty} a_n$ diverges.

## Hint

The comparison test only works in one direction. Make $a_n$ much smaller than $b_n$.

## Solution

False. Take $b_n = \frac{1}{n}$ and $a_n = \frac{1}{n^2}$. Then $0 \le a_n \le b_n$, and $\sum \frac{1}{n}$ diverges, but
$$\sum_{n=1}^{\infty}\frac{1}{n^2}$$
converges ($p$-series with $p = 2 > 1$). Knowing that the larger series diverges says nothing about the smaller one.
