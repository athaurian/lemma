---
id: "calc1-notes-varberg-calculus-c0399-q080"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.5"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-5"
question_number: 45
question_label: "45"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q080.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the logistic differential equation for an arbitrary constant of proportionality $k$, capacity $L$, and initial condition $y(0) = y_0$.

## Hint

Separate variables: $\frac{dy}{y(L-y)} = k\,dt$ and use $\frac{1}{y(L-y)} = \frac{1}{L}\left(\frac{1}{y}+\frac{1}{L-y}\right)$.

## Solution

Separating, $\frac{1}{L}\left(\frac{1}{y}+\frac{1}{L-y}\right)dy = k\,dt$, so $\ln\left|\frac{y}{L-y}\right| = kLt+C$. From $y(0)=y_0$, $\frac{y}{L-y} = \frac{y_0}{L-y_0}e^{kLt}$, hence $y = \boxed{\frac{L}{1+\frac{L-y_0}{y_0}e^{-kLt}}}$.
