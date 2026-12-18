---
id: "calc1-notes-varberg-calculus-c0399-q280"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 54
question_label: "54"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q280.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Use the table of integrals to evaluate the following integrals:

(a) $\displaystyle\int \frac{\sqrt{81-4x^2}}{x}\,dx$

(b) $\displaystyle\int e^x(9-e^{2x})^{3/2}\,dx$

## Hint

For (a) let $u = 2x$ and use the form $\int \dfrac{\sqrt{a^2-u^2}}{u}\,du$. For (b) let $u = e^x$ and use the form $\int (a^2-u^2)^{3/2}\,du$.

## Solution

(a) With $u = 2x$,

$$\int \frac{\sqrt{81-4x^2}}{x}\,dx = \int\frac{\sqrt{81-u^2}}{u}\,du = \sqrt{81-u^2} - 9\ln\left|\frac{9+\sqrt{81-u^2}}{u}\right| + C,$$

so

$$\int \frac{\sqrt{81-4x^2}}{x}\,dx = \boxed{\sqrt{81-4x^2} - 9\ln\left|\frac{9+\sqrt{81-4x^2}}{2x}\right| + C}.$$

(b) With $u = e^x$ and $du = e^x\,dx$,

$$\int e^x(9-e^{2x})^{3/2}\,dx = \int(9-u^2)^{3/2}\,du = \frac18\left[u(45-2u^2)\sqrt{9-u^2} + 243\arcsin\frac{u}{3}\right] + C,$$

so

$$\int e^x(9-e^{2x})^{3/2}\,dx = \boxed{\frac{(45-2e^{2x})e^x\sqrt{9-e^{2x}}}{8} + \frac{243}{8}\arcsin\frac{e^x}{3} + C}.$$
