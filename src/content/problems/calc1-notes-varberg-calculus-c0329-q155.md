---
id: "calc1-notes-varberg-calculus-c0329-q155"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 34
question_label: "6.5 Exercise 34"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q155.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 361)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the total force exerted by the fluid against the lateral surface of a right circular cylinder of height $6$ feet, which stands on its circular base of radius $5$ feet, if it is filled with oil ($\delta = 50$ pounds per cubic foot).

## Hint

At depth $y$ the lateral strip has area $2\pi(5)\,dy$ and pressure $\delta y$.

## Solution

A horizontal strip of the lateral surface at depth $y$ has area $2\pi\cdot 5\,dy$ and bears pressure $\delta y$, so
$$
F = \int_0^6 \delta\cdot y\cdot 10\pi\,dy = 10\pi\delta\left[\frac{y^2}{2}\right]_0^6
= 10\pi\cdot 50\cdot 18 = \boxed{9000\pi} \approx 28{,}274 \text{ lb}.
$$
