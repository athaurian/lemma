---
id: calc1-notes-varberg-calculus-c0414-q65
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 55
question_label: Sample Test Problem 55
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q65.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF pp. 427-428)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q64
---

## Problem

Use the table of integrals to evaluate the following integrals:

(a) $\displaystyle\int \cos x\sqrt{\sin^2 x+4}\,dx$

(b) $\displaystyle\int \frac{dx}{1-4x^2}$

## Hint

For (a) substitute $u = \sin x$ and use $\int\sqrt{u^2+a^2}\,du = \frac{u}{2}\sqrt{u^2+a^2}+\frac{a^2}{2}\ln\left(u+\sqrt{u^2+a^2}\right)$. For (b) use $\int\frac{du}{a^2-u^2} = \frac{1}{2a}\ln\left|\frac{a+u}{a-u}\right|$.

## Solution

(a) Let $u = \sin x$, $du = \cos x\,dx$,
$$\int \cos x\sqrt{\sin^2 x+4}\,dx = \int\sqrt{u^2+4}\,du = \frac{u}{2}\sqrt{u^2+4}+2\ln\left(u+\sqrt{u^2+4}\right) + C.$$
Back in $x$,
$$= \boxed{\frac{\sin x}{2}\sqrt{\sin^2 x+4} + 2\ln\left(\sin x+\sqrt{\sin^2 x+4}\right) + C}.$$

(b) Let $u = 2x$, $dx = du/2$,
$$\int \frac{dx}{1-4x^2} = \frac{1}{2}\int\frac{du}{1-u^2} = \frac{1}{4}\ln\left|\frac{1+u}{1-u}\right| + C = \boxed{\frac{1}{4}\ln\left|\frac{1+2x}{1-2x}\right| + C}.$$
