---
id: "calc1-notes-varberg-calculus-c0399-q256"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 30
question_label: "30"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q256.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integral.

$$\int \frac{dt}{t\left(t^{1/6}+1\right)}$$

## Hint

Substitute $u = t^{1/6}$, so $t = u^6$ and $dt = 6u^5\,du$.

## Solution

Let $u = t^{1/6}$, so $t = u^6$ and $dt = 6u^5\,du$. Then

$$\int \frac{dt}{t\left(t^{1/6}+1\right)} = \int \frac{6u^5\,du}{u^6(u+1)} = 6\int \frac{du}{u(u+1)}.$$

Since $\dfrac{1}{u(u+1)} = \dfrac{1}{u}-\dfrac{1}{u+1}$,

$$6\int \frac{du}{u(u+1)} = 6\ln|u|-6\ln|u+1|+C = \boxed{6\ln\left|\frac{t^{1/6}}{t^{1/6}+1}\right|+C},$$

or equivalently $\ln|t|-6\ln\left|t^{1/6}+1\right|+C$.
