---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q122"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 18
question_label: "Concepts Test 18"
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

$\sum_{n=1}^{\infty}\frac{1}{\ln(n^4+1)}$ converges.

## Hint

Estimate $\ln(n^4+1)$ from above and compare with the harmonic series.

## Solution

False. For $n \ge 2$, $n^4 + 1 \le 2n^4$, so
$$\ln(n^4+1) \le \ln 2 + 4\ln n \le 5\ln n.$$
Hence
$$\frac{1}{\ln(n^4+1)} \ge \frac{1}{5\ln n} \ge \frac{1}{5n},$$
because $\ln n \le n$. Since the harmonic series diverges, the given series diverges by comparison.
