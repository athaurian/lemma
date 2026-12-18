---
id: "calc1-notes-varberg-calculus-c0268-q265"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q265.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)"
---

## Problem

Find the average value of the function on the given interval.

$$G(v) = \frac{\sin v\cos v}{\sqrt{1+\cos^2 v}},\quad \left[0,\frac{\pi}{2}\right]$$

## Hint

Substitute $u = 1+\cos^2 v$, so $du = -2\sin v\cos v\,dv$.

## Solution

$$\frac{2}{\pi}\int_0^{\pi/2}\frac{\sin v\cos v}{\sqrt{1+\cos^2 v}}dv = \frac{2}{\pi}\cdot\frac12\int_1^2 u^{-1/2}du = \frac{1}{\pi}\left[2\sqrt u\right]_1^2 = \boxed{\frac{2\left(\sqrt2-1\right)}{\pi}}.$$
