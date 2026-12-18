---
id: "calc1-notes-varberg-calculus-c0399-q162"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 17
question_label: "17"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q162.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)"
rubric_files: []
has_diagram: false
---

## Problem

A tank initially contains 120 gallons of pure water. Brine with 1 pound of salt per gallon flows into the tank at 4 gallons per minute, and the well-stirred solution runs out at 6 gallons per minute. How much salt is in the tank after $t$ minutes, $0\le t\le 60$?

## Hint

The volume is $V(t) = 120-2t$. Then $\frac{dS}{dt} = 4-\frac{6S}{120-2t}$.

## Solution

$\frac{dS}{dt}+\frac{3S}{60-t} = 4$. The integrating factor is $(60-t)^{-3}$, so $\left(S(60-t)^{-3}\right)^{\prime} = 4(60-t)^{-3}$ and $S(60-t)^{-3} = 2(60-t)^{-2}+C$. With $S(0)=0$, $C = -\frac{1}{1800}$, so $S(t) = \boxed{2(60-t)-\frac{(60-t)^3}{1800}}$.
