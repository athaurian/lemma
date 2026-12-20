---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q123"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 19
question_label: "Concepts Test 19"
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

$\sum_{n=2}^{\infty}\frac{n+1}{(n\ln n)^2}$ converges.

## Hint

The term behaves like $\frac{1}{n(\ln n)^2}$. Use the integral test.

## Solution

True. For $n \ge 2$,
$$\frac{n+1}{(n\ln n)^2} = \frac{n+1}{n^2(\ln n)^2} \le \frac{2}{n(\ln n)^2}.$$
The series $\sum_{n=2}^{\infty}\frac{1}{n(\ln n)^2}$ converges by the integral test:
$$\int_2^{\infty}\frac{dx}{x(\ln x)^2} = \left[-\frac{1}{\ln x}\right]_2^{\infty} = \frac{1}{\ln 2} < \infty.$$
By comparison, the given series converges.
