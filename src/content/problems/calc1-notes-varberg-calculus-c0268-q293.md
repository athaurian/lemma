---
id: "calc1-notes-varberg-calculus-c0268-q293"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q293.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
---

## Problem

Use symmetry to help you evaluate the given integral.

$$\int_{-100}^{100}\left(v+\sin v+v\cos v+\sin^3 v\right)^2dv$$

## Hint

Expand the square. Every term that appears is even, so each contributes twice its integral over $[0,100]$.

## Solution

Expanding,

$$\left(v+\sin v+v\cos v+\sin^3 v\right)^2 = v^2+\sin^2v+v^2\cos^2v+\sin^6v + 2v\sin v+2v^2\cos v+2v\sin^3 v+2v\sin 2v+2\sin^4 v+2v\cos v\sin^3 v.$$

Every term is even ($v$ times an odd trigonometric factor is even, and the remaining products are even), so

$$\int_{-100}^{100} = 2\int_0^{100}.$$

The dominant terms are

$$2\int_0^{100}v^2dv + 2\int_0^{100}v^2\cos^2 v\,dv \approx \frac{2\cdot 10^6}{3}+\frac{10^6}{3} = 10^6,$$

and the remaining terms are bounded by a few thousand. Numerically the integral is

$$\approx \boxed{975{,}723.3}$$

(with the exact value containing $\sin 100, \cos 100, \sin 200,\dots$ boundary terms).
