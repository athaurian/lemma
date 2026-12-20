---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q105"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 1
question_label: "13.7 Exercise 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q105.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 720)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, evaluate the iterated integrals.

$$\int_{-3}^{7}\int_0^{2x}\int_0^{x-1} dz\,dy\,dx$$

## Hint

The integrand is $1$, so the inner integrals multiply the lengths of the intervals: $(x-1)(2x)$.

## Solution

$$\int_{-3}^{7}\int_0^{2x}\int_0^{x-1} dz\,dy\,dx = \int_{-3}^{7}(x-1)(2x)\,dx = \int_{-3}^{7}(2x^2-2x)\,dx = \left[\frac{2x^3}{3}-x^2\right]_{-3}^{7} = \boxed{\frac{620}{3}}$$
