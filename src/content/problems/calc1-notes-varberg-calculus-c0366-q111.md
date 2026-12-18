---
id: "calc1-notes-varberg-calculus-c0366-q111"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 9
question_label: "6.8 Sample Test 9"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q111.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

An upright cylindrical tank is 10 feet in diameter and 10 feet high. If water in the tank is 6 feet deep, how much work is done in pumping all the water over the top edge of the tank?

## Hint

A horizontal slice at height $y$ (from the bottom) must be lifted $10-y$ feet: $dW = 62.4\,\pi 5^2(10-y)\,dy$.

## Solution

Let $y$ be the height above the bottom. A slice of thickness $dy$ has weight $62.4\,\pi(5)^2dy$ and must be lifted $10-y$ feet:
$$W = \int_0^6 62.4\cdot 25\pi\,(10-y)\,dy = 62.4\cdot 25\pi\left[10y-\frac{y^2}{2}\right]_0^6 = 62.4\cdot 25\pi\cdot 42.$$
Thus $W = \boxed{65520\pi} \approx 205{,}838$ ft-lb (using $62.4$ lb/ft³ for the weight density of water).
