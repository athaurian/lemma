---
id: calc1-notes-varberg-calculus-c0414-q23
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 13
question_label: Sample Test Problem 13
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 817, answers to odd-numbered problems)
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q18
---

## Problem

$$\int \frac{dy}{\sqrt{2+3y^2}}$$

## Hint

This is the standard form $\int du/\sqrt{a^2+u^2}$ after writing $2+3y^2 = 3\left(\frac{2}{3}+y^2\right)$.

## Solution

Write $2+3y^2 = 3\left(y^2 + \frac{2}{3}\right)$ and use $\int \frac{du}{\sqrt{u^2+a^2}} = \ln\left|u+\sqrt{u^2+a^2}\right| + C$ with $a^2 = \frac{2}{3}$,
$$\int \frac{dy}{\sqrt{2+3y^2}} = \boxed{\frac{1}{\sqrt{3}}\ln\left|y+\sqrt{y^2+\frac{2}{3}}\right| + C}.$$
Equivalently, $\frac{1}{\sqrt{3}}\ln\left|\sqrt{3}\,y+\sqrt{2+3y^2}\right| + C$.

## Rubric Notes

Official answer key: $\frac{1}{\sqrt{3}}\ln\left|\sqrt{y^2+\frac{2}{3}}+y\right| + C$.
