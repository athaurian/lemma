---
id: "calc1-notes-varberg-calculus-c0399-q081"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.5"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-5"
question_number: 46
question_label: "46"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

Explain what happens to the solution of the logistic differential equation if the initial population size is larger than the maximum capacity.

## Hint

Look at the sign of $y^{\prime} = ky(L-y)$ when $y_0 > L$.

## Solution

If $y_0 > L$, then $L-y < 0$, so $y^{\prime} = ky(L-y) < 0$ and the population decreases. It decreases toward $L$ (the solution $y = \frac{L}{1+\frac{L-y_0}{y_0}e^{-kLt}}$ still has limit $L$ as $t\to\infty$) and never drops below $L$.
