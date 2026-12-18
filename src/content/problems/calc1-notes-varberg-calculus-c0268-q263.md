---
id: "calc1-notes-varberg-calculus-c0268-q263"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q263.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)"
---

## Problem

Find the average value of the function on the given interval.

$$g(x) = \tan x\sec^2 x,\quad \left[0,\frac{\pi}{4}\right]$$

## Hint

Substitute $u = \tan x$, so $du = \sec^2 x\,dx$.

## Solution

$$\frac{4}{\pi}\int_0^{\pi/4}\tan x\sec^2 x\,dx = \frac{4}{\pi}\int_0^1 u\,du = \frac{4}{\pi}\cdot\frac12 = \boxed{\frac{2}{\pi}}.$$
