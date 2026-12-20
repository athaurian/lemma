---
id: "calc2-ik22-cp-02-q12"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 12
question_label: "12"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q12.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to \infty} x^{3}e^{-x^{2}}$$

## Hint

Compare with a power of $x$: the exponential $e^{x^{2}}$ dominates every polynomial.

## Solution

Write $x^{3}e^{-x^{2}} = \frac{x^{3}}{e^{x^{2}}}$. For $x \ge 0$ the Taylor series of $e^{x^{2}}$ gives $e^{x^{2}} \ge \frac{x^{6}}{6}$, so

$$0 \le \frac{x^{3}}{e^{x^{2}}} \le \frac{6}{x^{3}}.$$

As $x \to \infty$, $\frac{6}{x^{3}} \to 0$, so by the squeeze theorem

$$\lim_{x \to \infty} x^{3}e^{-x^{2}} = 0.$$
