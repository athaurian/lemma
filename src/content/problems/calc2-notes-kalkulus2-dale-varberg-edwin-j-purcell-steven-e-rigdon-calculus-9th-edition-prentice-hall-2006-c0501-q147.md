---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q147"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 1
question_label: "Sample Test 1"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q147.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, determine whether the given sequence converges or diverges, and if it converges, find $\lim_{n \to \infty} a_n$.

$$a_n = \frac{9n}{\sqrt{9n^2 + 1}}$$

## Hint

Divide numerator and denominator by $n$ and let $1/n^2 \to 0$.

## Solution

For $n \ge 1$, divide numerator and denominator by $n$:
$$a_n = \frac{9n}{n\sqrt{9 + 1/n^2}} = \frac{9}{\sqrt{9 + 1/n^2}}.$$
As $n \to \infty$, $1/n^2 \to 0$, so $\sqrt{9 + 1/n^2} \to 3$. Hence the sequence converges and
$$\lim_{n \to \infty} a_n = \frac{9}{3} = 3.$$
