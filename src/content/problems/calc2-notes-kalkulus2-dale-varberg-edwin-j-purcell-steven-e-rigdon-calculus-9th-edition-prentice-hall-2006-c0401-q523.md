---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q523"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 49
question_label: "7.6 Exercise 49"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q523.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $c$ so that

$$\int_0^c \frac{1}{3\sqrt{2\pi}}x^{3/2}e^{-x/2}\,dx = 0.90.$$

## Hint

The integrand is the density of a chi-square distribution with 5 degrees of freedom.

## Solution

The integrand is the pdf of a $\chi^2$ distribution with $\nu$ degrees of freedom,

$$\frac{x^{\nu/2-1}e^{-x/2}}{2^{\nu/2}\Gamma(\nu/2)},$$

with $\nu/2-1 = 3/2$, so $\nu = 5$ and $2^{5/2}\Gamma(5/2) = 3\sqrt{2\pi}$ indeed. We need the 90th percentile, which a CAS or table gives as

$$\boxed{c \approx 9.236357}$$
