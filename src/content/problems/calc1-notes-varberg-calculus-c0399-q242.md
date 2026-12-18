---
id: "calc1-notes-varberg-calculus-c0399-q242"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 16
question_label: "16"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q242.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{3\,dt}{t^3-1}$$

## Hint

Factor $t^3-1$ as $(t-1)(t^2+t+1)$ and split the integrand with partial fractions.

## Solution

Factor $t^3-1 = (t-1)(t^2+t+1)$ and write

$$\frac{3}{t^3-1} = \frac{A}{t-1} + \frac{Bt+C}{t^2+t+1}.$$

Multiplying out produces $3 = A(t^2+t+1) + (Bt+C)(t-1)$. At $t=1$ this reads $3=3A$, which means $A=1$. Comparing $t^2$ coefficients, $0=A+B$, which forces $B=-1$. Comparing constants, $3=A-C$, which forces $C=-2$. Then

$$\int \frac{3\,dt}{t^3-1} = \int \frac{dt}{t-1} - \int \frac{t+2}{t^2+t+1}\,dt.$$

For the second integral, complete the square and split:

$$\frac{t+2}{t^2+t+1} = \frac{1}{2}\cdot\frac{2t+1}{t^2+t+1} + \frac{3/2}{(t+1/2)^2+3/4}.$$

The two pieces integrate to $\frac{1}{2}\ln(t^2+t+1)$ and $\sqrt{3}\arctan\frac{2t+1}{\sqrt{3}}$. Putting them together,

$$\int \frac{3\,dt}{t^3-1} = \boxed{\ln|t-1| - \frac{1}{2}\ln(t^2+t+1) - \sqrt{3}\arctan\frac{2t+1}{\sqrt{3}} + C}.$$
