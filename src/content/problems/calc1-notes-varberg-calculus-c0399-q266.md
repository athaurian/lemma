---
id: "calc1-notes-varberg-calculus-c0399-q266"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 40
question_label: "40"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q266.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The text layer separates dx above the expression and the duplicate extraction calc1-notes-varberg-calculus-c0414-q50 reads it as sqrt(1-6x-x^2) dx. The rule-line analysis of PDF p. 427 shows both a fraction bar and a radical rule, so the statement is dx/sqrt(1-6x-x^2)."
---

## Problem

Evaluate the integral.

$$\int \frac{dx}{\sqrt{1-6x-x^2}}$$

## Hint

Complete the square as $10-(x+3)^2$.

## Solution

Complete the square,

$$1-6x-x^2 = 1-(x^2+6x) = 1-\left((x+3)^2-9\right) = 10-(x+3)^2.$$

With $u = x+3$ and $du = dx$,

$$\int \frac{dx}{\sqrt{1-6x-x^2}} = \int \frac{du}{\sqrt{10-u^2}} = \arcsin\frac{u}{\sqrt{10}}+C = \boxed{\arcsin\frac{x+3}{\sqrt{10}}+C}.$$
