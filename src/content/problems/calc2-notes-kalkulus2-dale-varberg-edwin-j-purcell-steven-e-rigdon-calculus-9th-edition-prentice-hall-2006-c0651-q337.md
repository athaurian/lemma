---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q337"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 337
question_label: "13.2 Exercise 34"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q337.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

Use Problem 33 to evaluate
$$\int_0^{\sqrt{\ln 2}}\int_0^1 \frac{xy\,e^{x^2}}{1+y^2}\,dy\,dx$$

## Hint

Take $g(x)=x e^{x^2}$ and $h(y)=\frac{y}{1+y^2}$, then apply the product rule for separated integrands.

## Solution

The integrand is $g(x)h(y)$ with $g(x)=x e^{x^2}$ and $h(y)=\frac{y}{1+y^2}$, so the double integral is the product of two single integrals.

First, with $u=x^2$, $\int_0^{\sqrt{\ln 2}} x e^{x^2}\,dx = \frac{1}{2}\left[e^{x^2}\right]_0^{\sqrt{\ln 2}} = \frac{1}{2}(2-1) = \frac{1}{2}$.

Second, with $v=1+y^2$, $\int_0^1 \frac{y}{1+y^2}\,dy = \frac{1}{2}\left[\ln(1+y^2)\right]_0^1 = \frac{\ln 2}{2}$.

Hence the double integral equals $\frac{1}{2}\cdot\frac{\ln 2}{2} = \frac{\ln 2}{4}$.
