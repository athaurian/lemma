---
id: "calc1-notes-varberg-calculus-c0399-q281"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 55
question_label: "55"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q281.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The instructions of Problem 55 are printed at the bottom of PDF p. 427, and its two integrals are printed at the top of PDF p. 428, so the statement was completed from the following page of the same PDF."
---

## Problem

Use the table of integrals to evaluate the following integrals:

(a) $\displaystyle\int \cos x\sqrt{\sin^2 x + 4}\,dx$

(b) $\displaystyle\int \frac{dx}{1-4x^2}$

## Hint

For (a) let $u = \sin x$. For (b) let $u = 2x$ and use $\int \dfrac{du}{a^2-u^2}$.

## Solution

(a) With $u = \sin x$ and $du = \cos x\,dx$,

$$\int\cos x\sqrt{\sin^2 x+4}\,dx = \int\sqrt{u^2+4}\,du = \frac12\left[u\sqrt{u^2+4} + 4\ln\left(u+\sqrt{u^2+4}\right)\right] + C,$$

so

$$\int\cos x\sqrt{\sin^2 x+4}\,dx = \boxed{\frac12\left[\sin x\sqrt{\sin^2 x+4} + 4\ln\left(\sin x+\sqrt{\sin^2 x+4}\right)\right] + C}.$$

(b) With $u = 2x$ and $dx = \dfrac{du}{2}$,

$$\int\frac{dx}{1-4x^2} = \frac12\int\frac{du}{1-u^2} = \frac14\ln\left|\frac{1+u}{1-u}\right| + C = \boxed{\frac14\ln\left|\frac{1+2x}{1-2x}\right| + C}.$$
