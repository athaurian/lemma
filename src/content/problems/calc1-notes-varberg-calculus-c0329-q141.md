---
id: "calc1-notes-varberg-calculus-c0329-q141"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 13
question_label: "6.5 Exercise 13"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q141.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the work done in pumping all the oil (density $\delta = 50$ pounds per cubic foot) over the edge of a cylindrical tank that stands on one of its bases. Assume that the radius of the base is $4$ feet, the height is $10$ feet, and the tank is full of oil.

## Hint

A disk at height $y$ is lifted $10 - y$ feet; $W = \int_0^{10}\delta\pi(4)^2(10-y)\,dy$.

## Solution

Slice the oil into disks: a disk at height $y$ (from the base) has volume $\pi\cdot 4^2\,dy$ and must be lifted $10 - y$ feet. Thus
$$
W = \int_0^{10} 50\cdot 16\pi(10 - y)\,dy = 800\pi\left[10y - \frac{y^2}{2}\right]_0^{10}
= 800\pi\cdot 50 = \boxed{40{,}000\pi} \approx 125{,}664 \text{ ft-lb}.
$$
