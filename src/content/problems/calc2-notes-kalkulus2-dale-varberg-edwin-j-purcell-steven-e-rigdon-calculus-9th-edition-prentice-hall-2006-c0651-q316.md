---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q316"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 316
question_label: "13.2 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q316.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

13. $\displaystyle\int_0^{\ln 3}\int_0^1 xy\,e^{xy^2}\,dy\,dx$

## Hint

In the inner integral substitute $u=xy^2$, so that $du=2xy\,dy$.

## Solution

For fixed $x$, substitute $u=xy^2$. Then $du=2xy\,dy$ and
$$\int_0^1 xy\,e^{xy^2}\,dy = \frac{1}{2}\int_0^x e^u\,du = \frac{e^x-1}{2}.$$
Hence
$$\int_0^{\ln 3} \frac{e^x-1}{2}\,dx = \frac{1}{2}\big[e^x-x\big]_0^{\ln 3} = \frac{1}{2}(3-\ln 3-1) = 1-\frac{\ln 3}{2}.$$
