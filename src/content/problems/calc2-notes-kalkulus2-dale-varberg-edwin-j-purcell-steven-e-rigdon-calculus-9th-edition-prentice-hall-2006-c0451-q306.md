---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q306"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 30
question_label: "9.3 Exercise 30"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q306.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the series given in Problems 27-32, determine how large $n$ must be so that using the $n$th partial sum to approximate the series gives an error of no more than $0.0002$.

30. $\sum_{k=1}^{\infty}\dfrac{k}{e^{k^2}}$

## Hint

Require $\int_n^{\infty} xe^{-x^2}\,dx \le 0.0002$.

## Solution

The error bound is

$$E_n < \int_n^{\infty}xe^{-x^2}\,dx = \frac{1}{2}e^{-n^2}.$$

We need $\dfrac{1}{2}e^{-n^2} \le 0.0002$, i.e. $e^{n^2} \ge 2500$, so $n^2 \ge \ln 2500 \approx 7.824$ and $n \ge \sqrt{7.824} \approx 2.80$. Thus $n = 3$ suffices.
