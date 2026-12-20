---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q21"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 21
question_label: "13.4 Exercise 21"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-26, evaluate by using polar coordinates. Sketch the region of integration first.

$$\iint_S \frac{1}{4+x^2+y^2}\,dA,$$ where $S$ is as in Problem 20

## Hint

Use $x^2+y^2=r^2$ with the same sector as Problem 20, $0\le r\le 2$, $0\le\theta\le\pi/4$.

## Solution

With $S$ as in Problem 20, $$\iint_S \frac{1}{4+x^2+y^2}\,dA = \int_0^{\pi/4}\int_0^2 \frac{r}{4+r^2}\,dr\,d\theta = \frac{\pi}{4}\cdot\frac{1}{2}\left[\ln(4+r^2)\right]_0^2 = \frac{\pi}{4}\cdot\frac{\ln 2}{2} = \boxed{\frac{\pi\ln 2}{8}}$$
