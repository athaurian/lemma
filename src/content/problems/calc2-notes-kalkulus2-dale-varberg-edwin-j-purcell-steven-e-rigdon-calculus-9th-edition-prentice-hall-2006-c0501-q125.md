---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q125"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 21
question_label: "Concepts Test 21"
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
correct_choice: "T"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

If $0 \le a_{n+100} \le b_n$ for all natural numbers $n$ and if $\sum_{n=1}^{\infty} b_n$ converges, then $\sum_{n=1}^{\infty} a_n$ converges.

## Hint

Shift the index: for $n \ge 101$, $a_n \le b_{n-100}$. The first 100 terms do not affect convergence.

## Solution

True. For $n \ge 101$ put $m = n - 100 \ge 1$. The hypothesis gives $0 \le a_n \le b_{n-100}$, so
$$\sum_{n=101}^{\infty} a_n \le \sum_{m=1}^{\infty} b_m < \infty.$$
The first $100$ terms of $\sum a_n$ are finite in number, so the whole series converges.
