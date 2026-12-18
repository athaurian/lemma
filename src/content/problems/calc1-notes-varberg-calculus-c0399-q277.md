---
id: "calc1-notes-varberg-calculus-c0399-q277"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 51
question_label: "51"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q277.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the region bounded by the curve $s = \dfrac{t}{(t-1)^2}$, $s = 0$, $t = -6$, and $t = 0$.

## Hint

On $-6 \le t \le 0$ the curve lies below $s = 0$, so integrate $0 - s$.

## Solution

$$A = \int_{-6}^0\left(0 - \frac{t}{(t-1)^2}\right)dt.$$

Since $\dfrac{t}{(t-1)^2} = \dfrac{1}{t-1} + \dfrac{1}{(t-1)^2}$,

$$A = \int_{-6}^0\left(-\frac{1}{t-1} - \frac{1}{(t-1)^2}\right)dt = \left[-\ln|t-1| + \frac{1}{t-1}\right]_{-6}^0.$$

At $t = 0$ the bracket is $-1$, and at $t = -6$ it is $-\ln 7 - \dfrac17$, so

$$A = -1 + \ln 7 + \frac17 = \boxed{\ln 7 - \frac67}.$$
