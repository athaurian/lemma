---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q510"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 36
question_label: "7.6 Exercise 36"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q510.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a CAS to evaluate the definite integrals in Problems 31-40. If the CAS does not give an exact answer in terms of elementary functions, give a numerical approximation.

$$\int_0^3 x^4 e^{-x/2}\,dx$$

## Hint

Integrate by parts four times, or use the reduction formula for $\int x^n e^{ax}\,dx$.

## Solution

Repeated integration by parts (or the reduction formula) gives

$$\int x^4 e^{-x/2}\,dx = -2e^{-x/2}\left(x^4+8x^3+48x^2+192x+384\right)+C.$$

Evaluating from 0 to 3,

$$\int_0^3 x^4 e^{-x/2}\,dx = -2e^{-3/2}(81+216+432+576+384)+2(384) = \boxed{768-3378e^{-3/2}}$$

which is approximately $14.26$.
