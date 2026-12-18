---
id: "calc1-notes-varberg-calculus-c0399-q161"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 16
question_label: "16"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q161.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)"
rubric_files: []
has_diagram: false
---

## Problem

A tank initially contains 200 gallons of brine, with 50 pounds of salt in solution. Brine containing 2 pounds of salt per gallon is entering the tank at the rate of 4 gallons per minute and is flowing out at the same rate. If the mixture in the tank is kept uniform by constant stirring, find the amount of salt in the tank at the end of 40 minutes.

## Hint

Volume stays 200 gallons. $\frac{dS}{dt} = 8-\frac{4S}{200}$.

## Solution

$\frac{dS}{dt}+\frac{S}{50} = 8$, so $S = 400+Ke^{-t/50}$. From $S(0)=50$, $K=-350$: $S(t) = 400-350e^{-t/50}$ and $S(40) = \boxed{400-350e^{-4/5}}\approx 242.7$ pounds.
