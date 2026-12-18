---
id: "calc1-notes-varberg-calculus-c0399-q250"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 24
question_label: "24"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q250.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{t+9}{t^3+9t}\,dt$$

## Hint

Factor $t^3+9t = t(t^2+9)$ and use partial fractions.

## Solution

Since $t^3+9t = t(t^2+9)$, write

$$\frac{t+9}{t(t^2+9)} = \frac{A}{t} + \frac{Bt+C}{t^2+9}.$$

Multiplying out produces $t+9 = A(t^2+9) + (Bt+C)t$. At $t=0$ this reads $9=9A$, which means $A=1$. Comparing $t^2$ coefficients, $0=A+B$, which forces $B=-1$. Comparing $t$ coefficients, $1=C$. Then

$$\int \frac{t+9}{t^3+9t}\,dt = \int \frac{dt}{t} - \int \frac{t-1}{t^2+9}\,dt = \boxed{\ln|t| - \frac{1}{2}\ln(t^2+9) + \frac{1}{3}\arctan\frac{t}{3} + C}.$$
