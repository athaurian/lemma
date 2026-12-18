---
id: "calc1-notes-varberg-calculus-c0268-q303"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 52
question_label: "52"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
---

## Problem

Prove or disprove that the integral of the average value equals the integral of the function on the interval:

$$\int_a^b \bar{f}\,dx = \int_a^b f(x)\,dx,$$

where $\bar{f}$ is the average value of the function $f$ over the interval $[a,b]$.

## Hint

Use the definition $\bar{f} = \frac{1}{b-a}\int_a^b f(x)\,dx$.

## Solution

The statement is true. The average value is constant, so

$$\int_a^b \bar{f}\,dx = \bar{f}(b-a) = \left(\frac{1}{b-a}\int_a^b f(x)\,dx\right)(b-a) = \int_a^b f(x)\,dx.$$
