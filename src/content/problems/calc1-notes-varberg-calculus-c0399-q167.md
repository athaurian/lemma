---
id: "calc1-notes-varberg-calculus-c0399-q167"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 22
question_label: "22"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q167.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that tank 1 initially contains 100 gallons of solution, with 50 pounds of dissolved salt, and tank 2 contains 200 gallons, with 150 pounds of dissolved salt. Pure water flows into tank 1 at 2 gallons per minute, the well-mixed solution flows out and into tank 2 at the same rate, and finally, the solution in tank 2 drains away also at the same rate. Let $x(t)$ and $y(t)$ denote the amounts of salt in tanks 1 and 2, respectively, at time $t$. Find $y(t)$. Hint: First find $x(t)$ and use it in setting up the differential equation for tank 2.

## Hint

$\frac{dx}{dt} = -\frac{2x}{100}$ and $\frac{dy}{dt} = \frac{2x}{100}-\frac{2y}{200}$.

## Solution

First $x = 50e^{-t/50}$. Then $\frac{dy}{dt}+\frac{y}{100} = e^{-t/50}$, with integrating factor $e^{t/100}$: $\left(ye^{t/100}\right)^{\prime} = e^{-t/100}$, so $ye^{t/100} = -100e^{-t/100}+C$ and $y = -100e^{-t/50}+Ce^{-t/100}$. From $y(0)=150$, $C=250$, so $y(t) = \boxed{250e^{-t/100}-100e^{-t/50}}$.
