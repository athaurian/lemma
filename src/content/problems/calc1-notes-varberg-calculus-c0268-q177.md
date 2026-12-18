---
id: "calc1-notes-varberg-calculus-c0268-q177"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q177.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)"
---

## Problem

Use the Second Fundamental Theorem of Calculus to evaluate the definite integral.

$$\int_{1}^{8}\sqrt[3]{w}\,dw$$

## Hint

An antiderivative of $w^{1/3}$ is $\frac34 w^{4/3}$.

## Solution

$$\int_1^8 w^{1/3}\,dw = \left[\frac34 w^{4/3}\right]_1^8 = \frac34(16-1) = \boxed{\frac{45}{4}}.$$
