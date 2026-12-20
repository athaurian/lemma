---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q126"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 22
question_label: "Concepts Test 22"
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

If, for some $c > 0$, $ca_n \ge 1/n$ for all natural numbers $n$, then $\sum_{n=1}^{\infty} a_n$ diverges.

## Hint

The inequality gives $a_n \ge \frac{1}{cn}$. Compare with the harmonic series.

## Solution

True. Since $c > 0$ and $1/n > 0$, the inequality forces $a_n > 0$ and
$$a_n \ge \frac{1}{cn}.$$
The series $\sum_{n=1}^{\infty}\frac{1}{cn} = \frac{1}{c}\sum_{n=1}^{\infty}\frac{1}{n}$ diverges (harmonic series), so $\sum a_n$ diverges by the direct comparison test.
