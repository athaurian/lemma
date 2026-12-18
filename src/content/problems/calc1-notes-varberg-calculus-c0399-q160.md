---
id: "calc1-notes-varberg-calculus-c0399-q160"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 15
question_label: "15"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q160.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)"
rubric_files: []
has_diagram: false
---

## Problem

A tank contains 20 gallons of a solution, with 10 pounds of chemical A in the solution. At a certain instant, we begin pouring in a solution containing the same chemical in a concentration of 2 pounds per gallon. We pour at a rate of 3 gallons per minute while simultaneously draining off the resulting (well-stirred) solution at the same rate. Find the amount of chemical A in the tank after 20 minutes.

## Hint

The volume stays 20 gallons. With $A(t)$ the amount, $\frac{dA}{dt} = 2\cdot 3-\frac{3A}{20}$.

## Solution

$\frac{dA}{dt}+\frac{3}{20}A = 6$, so $A = 40+Ke^{-3t/20}$. From $A(0)=10$, $K=-30$: $A(t) = 40-30e^{-3t/20}$ and $A(20) = \boxed{40-30e^{-3}}\approx 38.5$ pounds.
