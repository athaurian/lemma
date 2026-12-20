---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q338"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 338
question_label: "13.2 Exercise 35"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q338.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate
$$\int_0^1\int_0^1 xy\,e^{x^2+y^2}\,dy\,dx$$

## Hint

Write $xy\,e^{x^2+y^2}$ as the product $\left(xe^{x^2}\right)\left(ye^{y^2}\right)$.

## Solution

The integrand is a product of a function of $x$ and a function of $y$, so
$$\int_0^1\int_0^1 xy\,e^{x^2+y^2}\,dy\,dx = \left(\int_0^1 xe^{x^2}\,dx\right)\left(\int_0^1 ye^{y^2}\,dy\right).$$
Each factor equals $\frac{e-1}{2}$, so the value is
$$\left(\frac{e-1}{2}\right)^2 = \frac{(e-1)^2}{4}.$$
