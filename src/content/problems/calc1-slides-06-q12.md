---
id: "calc1-slides-06-q12"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 12
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q12.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(m atau n ganjil) Carilah

$$\int \sin^3 x\cos^{-4}x\,dx$$

## Hint

The odd power is $\sin^3 x$. Rewrite $\sin^3 x = (1-\cos^2 x)\sin x$ and substitute $u = \cos x$.

## Solution

$$\int \sin^3 x\cos^{-4}x\,dx = \int \left(1-\cos^2 x\right)\cos^{-4}x\,\sin x\,dx.$$

Let $u = \cos x$, so $du = -\sin x\,dx$. Then

$$\int \left(1-\cos^2 x\right)\cos^{-4}x\,\sin x\,dx = -\int \left(u^{-4}-u^{-2}\right)du = -\left(\frac{u^{-3}}{-3}-\frac{u^{-1}}{-1}\right) + C,$$

which simplifies to

$$\frac{1}{3}u^{-3}-u^{-1}+C = \boxed{\frac{1}{3}\sec^3 x-\sec x+C}.$$
