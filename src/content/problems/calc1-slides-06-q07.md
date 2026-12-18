---
id: "calc1-slides-06-q07"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 7
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q07.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int \sin^n x\,dx$$

## Hint

Write $\sin^n x = \sin^{n-1}x\cdot\sin x$ and integrate by parts with $u = \sin^{n-1}x$, $dv = \sin x\,dx$. Then replace $\cos^2 x$ by $1-\sin^2 x$ and solve for the original integral.

## Solution

Let $u = \sin^{n-1}x$ and $dv = \sin x\,dx$. Then

$$du = (n-1)\sin^{n-2}x\cos x\,dx, \qquad v = -\cos x,$$

and integration by parts yields

$$\int \sin^n x\,dx = -\sin^{n-1}x\cos x + (n-1)\int \sin^{n-2}x\cos^2 x\,dx.$$

Replacing $\cos^2 x = 1 - \sin^2 x$ in the last integral,

$$\int \sin^n x\,dx = -\sin^{n-1}x\cos x + (n-1)\int \sin^{n-2}x\,dx - (n-1)\int \sin^n x\,dx.$$

Moving the last term to the left and dividing by $n$,

$$\int \sin^n x\,dx = \boxed{-\frac{\sin^{n-1}x\cos x}{n} + \frac{n-1}{n}\int \sin^{n-2}x\,dx},$$

valid for $n \ge 2$. This is a reduction formula, which expresses the integral for $n$ through the integral for $n-2$.
