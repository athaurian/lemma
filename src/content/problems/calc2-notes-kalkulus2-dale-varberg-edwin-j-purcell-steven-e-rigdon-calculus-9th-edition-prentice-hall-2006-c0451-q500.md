---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q500"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 35
question_label: "9.7 Exercise 35"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q500.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 497)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Did you ever wonder how people find the decimal expansion of $\pi$ to a large number of places? One method depends on the following identity (see Problem 76 of Section 6.8).
$$\pi = 16\tan^{-1}\left(\frac{1}{5}\right) - 4\tan^{-1}\left(\frac{1}{239}\right)$$
Find the first 6 digits of $\pi$ using this identity and the series for $\tan^{-1}x$. (You will need terms through $x^9/9$ for $\tan^{-1}\left(\frac15\right)$, but only the first term for $\tan^{-1}\left(\frac{1}{239}\right)$.)

## Hint

Expand each arctangent and keep the terms the problem indicates.

## Solution

Use $\tan^{-1}x = x - \frac{x^3}{3} + \frac{x^5}{5} - \frac{x^7}{7} + \frac{x^9}{9} - \cdots$.

For $x = \frac15$:
$$\tan^{-1}\frac15 \approx \frac15 - \frac{1}{3\cdot5^3} + \frac{1}{5\cdot5^5} - \frac{1}{7\cdot5^7} + \frac{1}{9\cdot5^9} = 0.2 - 0.0026667 + 0.000064 - 0.0000018 + 0.0000001 = 0.1973956.$$

For $x = \frac{1}{239}$, the first term already suffices:
$$\tan^{-1}\frac{1}{239} \approx \frac{1}{239} = 0.0041841.$$

Therefore
$$\pi \approx 16(0.1973956) - 4(0.0041841) = 3.158329 - 0.016736 = 3.141593.$$
The first 6 digits of $\pi$ are $\boxed{3.14159}$ (the error is below $10^{-6}$).
