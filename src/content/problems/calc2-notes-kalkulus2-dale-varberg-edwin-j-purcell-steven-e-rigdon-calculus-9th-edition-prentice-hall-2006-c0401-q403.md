---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q403"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 3
question_label: "7.6 Exercise 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q403.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-12, evaluate the given integral.

$$\int_1^2 \frac{\ln x}{x}\,dx$$

## Hint

Substitute $u = \ln x$, so that $du = dx/x$.

## Solution

Let $u = \ln x$, $du = dx/x$. When $x = 1$, $u = 0$, and when $x = 2$, $u = \ln 2$. Therefore

$$\int_1^2 \frac{\ln x}{x}\,dx = \int_0^{\ln 2} u\,du = \left[\frac{u^2}{2}\right]_0^{\ln 2} = \boxed{\frac{(\ln 2)^2}{2}}$$
