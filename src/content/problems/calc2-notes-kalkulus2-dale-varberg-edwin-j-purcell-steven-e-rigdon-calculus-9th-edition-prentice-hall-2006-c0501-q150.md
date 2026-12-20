---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q150"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 4
question_label: "Sample Test 4"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q150.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, determine whether the given sequence converges or diverges, and if it converges, find $\lim_{n \to \infty} a_n$.

$$a_n = \frac{n!}{3^n}$$

## Hint

Look at the ratio $a_{n+1}/a_n$ and note that $n!$ grows faster than any exponential.

## Solution

Compare consecutive terms:
$$\frac{a_{n+1}}{a_n} = \frac{(n+1)!/3^{n+1}}{n!/3^n} = \frac{n+1}{3}.$$
This ratio tends to $\infty$, so the terms eventually increase by more than a factor of $2$ at each step and
$$\lim_{n \to \infty} a_n = \infty.$$
The sequence diverges (it is unbounded).
