---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q509"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 35
question_label: "7.6 Exercise 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q509.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a CAS to evaluate the definite integrals in Problems 31-40. If the CAS does not give an exact answer in terms of elementary functions, give a numerical approximation.

$$\int_1^4 \frac{\sqrt{t}}{1+t^8}\,dt$$

## Hint

Substitute $u = \sqrt{t}$ to turn the integral into a rational one, then use the CAS.

## Solution

Let $u = \sqrt{t}$, so $t = u^2$ and $dt = 2u\,du$. Then

$$\int_1^4 \frac{\sqrt{t}}{1+t^8}\,dt = \int_1^2 \frac{2u^2}{1+u^{16}}\,du.$$

The integrand is rational, so the CAS can produce an exact antiderivative in elementary functions, but it is a long partial-fraction expression over the sixteenth roots of unity. Therefore the CAS reports the numerical value

$$\boxed{\int_1^4 \frac{\sqrt{t}}{1+t^8}\,dt \approx 0.110829}$$
