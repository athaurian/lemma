---
id: "calc1-notes-varberg-calculus-c0329-q149"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 21
question_label: "6.5 Exercise 21"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q149.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A space capsule weighing $5000$ pounds is propelled to an altitude of $200$ miles above the surface of the earth. How much work is done against the force of gravity? Assume that the earth is a sphere of radius $4000$ miles and that the force of gravity is $f(x) = -k/x^2$, where $x$ is the distance from the center of the earth to the capsule (the inverse-square law). Thus, the lifting force required is $k/x^2$, and this equals $5000$ when $x = 4000$.

## Hint

$k = 5000\cdot 4000^2$; $W = \int_{4000}^{4200} k\,x^{-2}dx$.

## Solution

From $k/4000^2 = 5000$, $k = 5000\cdot 16{,}000{,}000 = 8\times 10^{10}$, and
$$
W = \int_{4000}^{4200}\frac{k}{x^2}\,dx
= k\left[\frac{-1}{x}\right]_{4000}^{4200}
= 8\times10^{10}\left(\frac{1}{4000} - \frac{1}{4200}\right)
= \frac{20{,}000{,}000}{21} \approx 952{,}381 \text{ mile-pounds}.
$$
Multiplying by $5280$ ft/mi, $W \approx \boxed{5.03\times 10^9}$ ft-lb.
