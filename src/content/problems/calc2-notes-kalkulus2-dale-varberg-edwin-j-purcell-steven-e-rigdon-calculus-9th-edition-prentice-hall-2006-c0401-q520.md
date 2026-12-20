---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q520"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 46
question_label: "7.6 Exercise 46"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q520.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-48, the density of a rod is given. Find $c$ so that the mass from 0 to $c$ is equal to 1. Whenever possible find an exact solution. If this is not possible, find an approximation for $c$. (See Examples 4 and 5).

$$\delta(x) = \ln(x^3+1)$$

## Hint

Integrate by parts and use partial fractions on the remaining rational integral, then solve numerically.

## Solution

Integrating by parts,

$$\int \ln(x^3+1)\,dx = x\ln(x^3+1) - \int \frac{3x^3}{x^3+1}\,dx = x\ln(x^3+1) - 3x + 3\int\frac{dx}{x^3+1},$$

and

$$\int\frac{dx}{x^3+1} = \frac13\ln(x+1) - \frac16\ln(x^2-x+1) + \frac{1}{\sqrt3}\arctan\frac{2x-1}{\sqrt3}.$$

Setting the mass $\int_0^c\ln(x^3+1)\,dx = 1$ and solving numerically gives

$$\boxed{c \approx 1.661519}$$
