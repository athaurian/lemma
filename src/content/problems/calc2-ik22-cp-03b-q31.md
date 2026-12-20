---
id: "calc2-ik22-cp-03b-q31"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Barisan dan Deret Tak Hingga (CP03B)"
paper_slug: "calc2-ik22-cp-03b"
question_number: 31
question_label: "B13"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-03b-q31.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP03B - Barisan & Deret Tak Hingga.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah convergence set dari power series berikut.

$$\frac{2}{3} \sum_{n=0}^{\infty} \left(\frac{x}{3}\right)^{n}$$

## Hint

This is a constant multiple of a geometric series in $\frac{x}{3}$.

## Solution

The series is a geometric series with ratio $r = \frac{x}{3}$:

$$\frac{2}{3} \sum_{n=0}^{\infty} \left(\frac{x}{3}\right)^{n}.$$

A geometric series converges exactly when $|r| < 1$, that is, when $\left|\frac{x}{3}\right| < 1$, or $|x| < 3$. The radius of convergence is $R = 3$.

Endpoints:

- $x = 3$: the series becomes $\frac{2}{3}\sum 1^n$, which diverges.
- $x = -3$: the series becomes $\frac{2}{3}\sum (-1)^n$, which diverges.

Hence the convergence set is

$$(-3, 3).$$

(For reference, on this set the sum is $\frac{2}{3}\cdot\frac{1}{1-x/3} = \frac{2}{3-x}$.)
