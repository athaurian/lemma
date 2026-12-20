---
id: "calc2-ik22-cp-02-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to \infty} \frac{4x}{\ln\left(50x + e^{x}\right)}$$

## Hint

Both the numerator and the denominator grow without bound. Pull $e^{x}$ out of the logarithm, or apply L'Hôpital's rule to the $\frac{\infty}{\infty}$ form.

## Solution

The limit has the form $\frac{\infty}{\infty}$. Factor $e^{x}$ out of the logarithm:

$$\ln\left(50x + e^{x}\right) = \ln\left(e^{x}\left(1 + 50xe^{-x}\right)\right) = x + \ln\left(1 + 50xe^{-x}\right).$$

Since $50xe^{-x} \to 0$, the denominator behaves like $x$. Therefore

$$\lim_{x \to \infty} \frac{4x}{\ln\left(50x + e^{x}\right)} = \lim_{x \to \infty} \frac{4x}{x + \ln\left(1 + 50xe^{-x}\right)} = \lim_{x \to \infty} \frac{4}{1 + \frac{\ln\left(1 + 50xe^{-x}\right)}{x}} = \frac{4}{1 + 0} = 4.$$

L'Hôpital's rule applied once to the $\frac{\infty}{\infty}$ form gives the same answer.
