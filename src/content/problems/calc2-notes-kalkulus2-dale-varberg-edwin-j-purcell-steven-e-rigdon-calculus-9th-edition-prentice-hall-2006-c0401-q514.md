---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q514"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 40
question_label: "7.6 Exercise 40"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q514.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a CAS to evaluate the definite integrals in Problems 31-40. If the CAS does not give an exact answer in terms of elementary functions, give a numerical approximation.

$$\int_1^3 \frac{du}{u\sqrt{2u-1}}$$

## Hint

Substitute $v = \sqrt{2u-1}$.

## Solution

Let $v = \sqrt{2u-1}$, so $u = (v^2+1)/2$ and $du = v\,dv$. Then

$$\int \frac{du}{u\sqrt{2u-1}} = \int \frac{v\,dv}{\frac{v^2+1}{2}\,v} = 2\int\frac{dv}{v^2+1} = 2\arctan v.$$

The limits $u=1$ and $u=3$ become $v=1$ and $v=\sqrt5$, so

$$\boxed{2\left(\arctan\sqrt5 - \frac{\pi}{4}\right)} \approx 0.7297$$
