---
id: "calc1-notes-varberg-calculus-c0399-q163"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 18
question_label: "18"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q163.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)"
rubric_files: []
has_diagram: false
---

## Problem

A tank initially contains 50 gallons of brine, with 30 pounds of salt in solution. Water runs into the tank at 3 gallons per minute and the well-stirred solution runs out at 2 gallons per minute. How long will it be until there are 25 pounds of salt in the tank?

## Hint

The volume is $V(t) = 50+t$, and $\frac{dS}{dt} = -\frac{2S}{50+t}$.

## Solution

Separating: $\frac{dS}{S} = -\frac{2\,dt}{50+t}$, so $\ln S = -2\ln(50+t)+C$ and $S = \frac{K}{(50+t)^2}$. From $S(0)=30$, $K = 30\cdot 2500 = 75000$. Setting $S = 25$: $(50+t)^2 = 3000$, so $t = \boxed{10\sqrt{30}-50}\approx 4.77$ minutes.
