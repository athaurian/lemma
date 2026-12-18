---
id: "calc1-notes-varberg-calculus-c0268-q239"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 70
question_label: "70"
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q239.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)"
---

## Problem

The mass, in kilograms, of a rod measured from the left endpoint to the point $x$ meters away is $m(x) = x+x^2/8$. What is the density $d(x)$ of the rod, measured in kilograms per meter? Assuming that the rod is $2$ meters long, express the total mass of the rod in terms of its density.

## Hint

Density is the derivative of mass with respect to length, and the total mass is the integral of density.

## Solution

$$d(x) = m'(x) = \boxed{1+\frac{x}{4}}.$$

The total mass is

$$m(2) = \int_0^2 d(x)\,dx = \int_0^2\left(1+\frac{x}{4}\right)dx = 2+\frac12 = \boxed{\frac52} \text{ kg}.$$
