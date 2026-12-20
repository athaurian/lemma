---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q512"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 38
question_label: "7.6 Exercise 38"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q512.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a CAS to evaluate the definite integrals in Problems 31-40. If the CAS does not give an exact answer in terms of elementary functions, give a numerical approximation.

$$\int_{-\pi/4}^{\pi/4} \frac{x^3}{4+\tan x}\,dx$$

## Hint

Try to split the integrand into an odd part and a part whose integral can be computed, then use the symmetry of the interval.

## Solution

Write $\frac{1}{4+\tan x} = \frac{\cos x}{4\cos x+\sin x}$ and pair $x$ with $-x$:

$$\frac{x^3\cos x}{4\cos x+\sin x} + \frac{(-x)^3\cos x}{4\cos x-\sin x} = -2x^3\frac{\sin x\cos x}{16\cos^2 x-\sin^2 x}.$$

The resulting integrand is even and elementary in principle, but its antiderivative involves dilogarithms, so the CAS does not give an answer in elementary functions. Numerically,

$$\boxed{\int_{-\pi/4}^{\pi/4} \frac{x^3}{4+\tan x}\,dx \approx -0.009209}$$
