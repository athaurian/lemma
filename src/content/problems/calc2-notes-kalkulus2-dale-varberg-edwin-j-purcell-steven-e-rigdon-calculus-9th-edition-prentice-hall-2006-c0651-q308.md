---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q308"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 308
question_label: "13.2 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q308.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

5. $\displaystyle\int_1^2\int_0^3 (xy+y^2)\,dx\,dy$

## Hint

Here $x$ is the inner variable: integrate $(xy+y^2)$ with respect to $x$ first.

## Solution

The inner integral is
$$\int_0^3 (xy+y^2)\,dx = \left[\frac{x^2y}{2}+xy^2\right]_0^3 = \frac{9y}{2}+3y^2.$$
Then
$$\int_1^2 \left(\frac{9y}{2}+3y^2\right)dy = \left[\frac{9y^2}{4}+y^3\right]_1^2 = \left(9+8\right)-\left(\frac{9}{4}+1\right) = \frac{55}{4}.$$
