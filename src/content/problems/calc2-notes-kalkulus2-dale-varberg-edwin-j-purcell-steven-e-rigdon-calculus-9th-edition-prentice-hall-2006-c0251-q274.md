---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q274"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 31
question_label: "Sample Test 31"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $f(x) = \int_{2x}^{5x} \frac1t\,dt$, then $f$ is a constant function on $(0, \infty)$.

## Hint

Differentiate $f$ with the Fundamental Theorem of Calculus and the chain rule.

## Solution

For $x > 0$ the integrand $1/t$ is continuous on $[2x, 5x]$, so the Fundamental Theorem with the chain rule gives
$$f'(x) = \frac{1}{5x}\cdot 5 - \frac{1}{2x}\cdot 2 = \frac1x - \frac1x = 0.$$
Since $f' = 0$ on the interval $(0,\infty)$, $f$ is constant there. Indeed
$$f(x) = \ln(5x) - \ln(2x) = \ln\frac52 \quad \text{for all } x > 0.$$
