---
id: calc1-notes-varberg-calculus-c0414-q64
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 54
question_label: Sample Test Problem 54
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q64.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q65
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q65
---

## Problem

Use the table of integrals to evaluate the following integrals:

(a) $\displaystyle\int \frac{\sqrt{1-4x^2}}{x}\,dx$

(b) $\displaystyle\int \frac{e^x}{\left(9-e^{2x}\right)^{3/2}}\,dx$

## Hint

For (a) substitute $u = 2x$ and use $\int\frac{\sqrt{a^2-u^2}}{u}\,du = \sqrt{a^2-u^2} - a\ln\left|\frac{a+\sqrt{a^2-u^2}}{u}\right|$. For (b) substitute $u = e^x$ and use $\int\frac{du}{(a^2-u^2)^{3/2}} = \frac{u}{a^2\sqrt{a^2-u^2}}$.

## Solution

(a) Let $u = 2x$, $dx = du/2$,
$$\int \frac{\sqrt{1-4x^2}}{x}\,dx = \int \frac{\sqrt{1-u^2}}{u}\,du = \sqrt{1-u^2} - \ln\left|\frac{1+\sqrt{1-u^2}}{u}\right| + C.$$
Back in $x$,
$$= \boxed{\sqrt{1-4x^2} - \ln\left|\frac{1+\sqrt{1-4x^2}}{2x}\right| + C}.$$

(b) Let $u = e^x$, $du = e^x\,dx$,
$$\int \frac{e^x}{(9-e^{2x})^{3/2}}\,dx = \int \frac{du}{(9-u^2)^{3/2}} = \frac{u}{9\sqrt{9-u^2}} + C = \boxed{\frac{e^x}{9\sqrt{9-e^{2x}}} + C}.$$
