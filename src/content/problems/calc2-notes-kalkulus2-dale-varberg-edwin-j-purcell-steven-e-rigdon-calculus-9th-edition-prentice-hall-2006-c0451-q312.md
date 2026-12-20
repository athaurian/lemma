---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q312"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 36
question_label: "9.3 Exercise 36"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

36. Using Problem 35, show that the sequence

$$B_n = 1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n} - \ln(n+1)$$

is increasing and bounded above by $1$.

## Hint

Compute $B_{n+1}-B_n$ and use $\ln(1+h) < h$.

## Solution

Let $H_n = 1 + \frac{1}{2} + \cdots + \frac{1}{n}$. Then

$$B_{n+1} - B_n = \frac{1}{n+1} - \left[\ln(n+2) - \ln(n+1)\right] = \frac{1}{n+1} - \ln\left(1 + \frac{1}{n+1}\right) > 0,$$

because $\ln(1+h) < h$ for $h > 0$. So $\{B_n\}$ is increasing.

By Problem 35, $H_n < 1 + \ln n$, hence

$$B_n < 1 + \ln n - \ln(n+1) < 1.$$

Also $H_n > \ln(n+1)$ by Problem 35, so $B_n > 0$. Thus $\{B_n\}$ is increasing and bounded above by $1$.
