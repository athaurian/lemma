---
id: "calc1-notes-varberg-calculus-c0414-q34"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 24
question_label: "Sample Test Problem 24"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q34.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \frac{t+9}{t^3+9t}\,dt$$

## Hint

Factor $t^3+9t = t(t^2+9)$ and use partial fractions.

## Solution

Write
$$\frac{t+9}{t(t^2+9)} = \frac{1}{t} + \frac{1-t}{t^2+9},$$
since $t+9 = (t^2+9) + (1-t)t$. Then
$$\int \frac{t+9}{t^3+9t}\,dt = \int \frac{dt}{t} + \int \frac{dt}{t^2+9} - \int \frac{t}{t^2+9}\,dt.$$
The middle integral is $\frac{1}{3}\arctan\frac{t}{3}$ and the last is $\frac{1}{2}\ln(t^2+9)$. So
$$\int \frac{t+9}{t^3+9t}\,dt = \boxed{\ln|t| - \frac{1}{2}\ln(t^2+9) + \frac{1}{3}\arctan\frac{t}{3} + C}.$$
