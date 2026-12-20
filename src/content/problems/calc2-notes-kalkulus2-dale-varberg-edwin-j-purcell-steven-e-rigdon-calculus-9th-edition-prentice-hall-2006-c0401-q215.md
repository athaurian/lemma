---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q215"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 15
question_label: "7.4 Exercise 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q215.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, perform the indicated integrations.

$$\int\frac{2z-3}{\sqrt{1-z^{2}}}\,dz$$

## Hint

Split the integral into two pieces, one with numerator proportional to $z$ and one constant.

## Solution

Write

$$\int\frac{2z-3}{\sqrt{1-z^{2}}}\,dz = 2\int\frac{z}{\sqrt{1-z^{2}}}\,dz-3\int\frac{dz}{\sqrt{1-z^{2}}}.$$

For the first integral substitute $u = 1-z^{2}$, $du = -2z\,dz$:

$$2\int\frac{z}{\sqrt{1-z^{2}}}\,dz = -\int u^{-1/2}\,du = -2\sqrt{u} = -2\sqrt{1-z^{2}}.$$

The second integral is standard: $3\int dz/\sqrt{1-z^{2}} = 3\arcsin z$. Hence

$$\boxed{\int\frac{2z-3}{\sqrt{1-z^{2}}}\,dz = -2\sqrt{1-z^{2}}-3\arcsin z+C}.$$
