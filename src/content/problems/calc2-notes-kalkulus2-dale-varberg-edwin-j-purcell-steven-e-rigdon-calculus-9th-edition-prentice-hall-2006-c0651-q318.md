---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q318"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 318
question_label: "13.2 Exercise 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q318.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

15. $\displaystyle\int_0^\pi\int_0^3 y\cos^2 x\,dy\,dx$

## Hint

Separate the integral and use $\cos^2 x=\frac{1+\cos 2x}{2}$.

## Solution

The integrand is a product and the limits are constant, so
$$\int_0^\pi\int_0^3 y\cos^2 x\,dy\,dx = \left(\int_0^3 y\,dy\right)\left(\int_0^\pi \cos^2 x\,dx\right).$$
The first factor is $9/2$. For the second,
$$\int_0^\pi \cos^2 x\,dx = \int_0^\pi \frac{1+\cos 2x}{2}\,dx = \frac{\pi}{2}.$$
Hence the value is $\frac{9}{2}\cdot\frac{\pi}{2} = \frac{9\pi}{4}$.
