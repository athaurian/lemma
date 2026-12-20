---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q302"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 26
question_label: "9.3 Exercise 26"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q302.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 23-26, estimate the error that is made by approximating the sum of the given series by the sum of the first five terms (see Example 5).

26. $\sum_{k=1}^{\infty}\dfrac{1}{k(k+1)} = \sum_{k=1}^{\infty}\left(\dfrac{1}{k}-\dfrac{1}{k+1}\right)$

## Hint

This series telescopes, so the error has an exact value.

## Solution

The series telescopes: $S_n = 1 - \dfrac{1}{n+1}$, so the exact error after five terms is

$$E_5 = \sum_{k=6}^{\infty}\left(\frac{1}{k}-\frac{1}{k+1}\right) = \frac{1}{6} \approx 0.1667.$$

The integral estimate agrees in size: $E_5 < \int_5^{\infty}\frac{dx}{x(x+1)} = \ln\dfrac{6}{5} \approx 0.1823$.
