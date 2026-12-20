---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q314"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 38
question_label: "9.3 Exercise 38"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

38. Use Problem 35 to get good upper and lower bounds for the sum of the first 10 million terms of the harmonic series.

## Hint

Put $n = 10^7$ in the inequalities of Problem 35.

## Solution

Let $H_n = 1 + \frac{1}{2} + \cdots + \frac{1}{n}$ with $n = 10^7$. Problem 35 gives

$$\ln(n+1) < H_n < 1 + \ln n.$$

Numerically, $\ln(10^7+1) \approx 16.11810$ and $1 + \ln 10^7 \approx 17.11810$, so

$$16.11810 < H_{10^7} < 17.11810.$$

A much sharper estimate comes from $H_n = \gamma + \ln(n+1) + (B_n - \gamma)$ with $\gamma \approx 0.57722$ and $B_n - \gamma$ very small: $H_{10^7} \approx 16.69531$.
