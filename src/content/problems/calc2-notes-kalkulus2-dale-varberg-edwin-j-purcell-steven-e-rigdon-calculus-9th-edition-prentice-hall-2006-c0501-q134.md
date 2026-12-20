---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q134"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 30
question_label: "Concepts Test 30"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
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

If $\sum_{n=0}^{\infty} a_n x^n$ converges at $x = -2$, then it also converges at $x = 2$.

## Hint

Convergence at $-2$ only gives radius $R \ge 2$. If $R = 2$, the point $x = 2$ is the other endpoint and may diverge.

## Solution

False. Take $a_n = \frac{1}{n2^n}$ for $n \ge 1$ and $a_0 = 0$, so the series is
$$\sum_{n=1}^{\infty}\frac{x^n}{n2^n}.$$
At $x = -2$ this is $\sum_{n=1}^{\infty}\frac{(-1)^n}{n}$, which converges (alternating harmonic series). At $x = 2$ it is $\sum_{n=1}^{\infty}\frac{1}{n}$, the harmonic series, which diverges. So convergence at $x = -2$ does not imply convergence at $x = 2$.
