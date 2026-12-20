---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q109"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 5
question_label: "13.7 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q109.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 720)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, evaluate the iterated integrals.

$$\int_4^{24}\int_0^{24-x}\int_0^{24-x-y}\frac{y+z}{x}\,dz\,dy\,dx$$

## Hint

Evaluate the inner two integrals first: they reduce to $(24-x)^3/3$, leaving $\frac{1}{3}\int_4^{24}\frac{(24-x)^3}{x}dx$.

## Solution

The inner two integrals give $$\int_0^{H}\int_0^{H-y}\frac{y+z}{x}\,dz\,dy = \frac{1}{x}\int_0^H\left[y(H-y)+\frac{(H-y)^2}{2}\right]dy = \frac{H^3}{3x},$$ where $H=24-x$. Hence $$\int_4^{24}\frac{(24-x)^3}{3x}\,dx = \frac{1}{3}\int_0^{20}\frac{v^3}{24-v}\,dv = \frac{1}{3}\int_0^{20}\left(-v^2-24v-576+\frac{13824}{24-v}\right)dv$$ $$= \frac{1}{3}\left[-\frac{8000}{3}-4800-11520+13824\ln 6\right] = \boxed{-\frac{56960}{9}+4608\ln 6}$$
