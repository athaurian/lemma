---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q94"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 66
question_label: "4.4 Exercise 66"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q94.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 252)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The mass, in kilograms, of a rod measured from the left endpoint to the point $x$ meters away is $m(x) = x + x^2/8$. What is the density $\delta(x)$ of the rod, measured in kilograms per meter? Assuming that the rod is 2 meters long, express the total mass of the rod in terms of its density.

## Hint

Density is the derivative of mass with respect to length, and the total mass is the integral of density over the rod.

## Solution

Density is the rate of change of mass with respect to length:
$$\delta(x) = m'(x) = \boxed{1 + \frac{x}{4} \text{ kg/m}}.$$
For a rod 2 meters long, the total mass is
$$m(2) - m(0) = \int_0^2 \delta(x)\,dx = \int_0^2 \left(1 + \frac{x}{4}\right)dx = \left[x + \frac{x^2}{8}\right]_0^2 = 2 + \frac12 = \boxed{\frac52 \text{ kg}}.$$
