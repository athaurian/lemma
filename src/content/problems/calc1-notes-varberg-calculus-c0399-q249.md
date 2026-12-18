---
id: "calc1-notes-varberg-calculus-c0399-q249"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 23
question_label: "23"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q249.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int e^{t/3}\sin 3t\,dt$$

## Hint

Integrate by parts twice and solve for the integral.

## Solution

Let $I = \int e^{t/3}\sin 3t\,dt$. Integrating by parts with $u = \sin 3t$ and $dv = e^{t/3}dt$ produces

$$I = 3e^{t/3}\sin 3t - 9\int e^{t/3}\cos 3t\,dt.$$

A second integration by parts on the remaining integral, with $u = \cos 3t$, produces

$$\int e^{t/3}\cos 3t\,dt = 3e^{t/3}\cos 3t + 9I.$$

Substituting back,

$$I = 3e^{t/3}\sin 3t - 27e^{t/3}\cos 3t - 81I,$$

so $82I = 3e^{t/3}(\sin 3t - 9\cos 3t)$ and

$$I = \boxed{\frac{3e^{t/3}}{82}(\sin 3t - 9\cos 3t) + C}.$$
