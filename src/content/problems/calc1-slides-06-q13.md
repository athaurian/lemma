---
id: "calc1-slides-06-q13"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 13
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q13.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(m dan n genap) Carilah

$$\int \sin^2 x\cos^4 x\,dx$$

## Hint

Both powers are even, so use the half-angle identities for $\sin^2 x$ and $\cos^2 x$, expand, and reduce the resulting even powers once more.

## Solution

$$\int \sin^2 x\cos^4 x\,dx = \int \frac{1-\cos 2x}{2}\left(\frac{1+\cos 2x}{2}\right)^2 dx = \frac{1}{8}\int\left(1+\cos 2x-\cos^2 2x-\cos^3 2x\right)dx.$$

With $\cos^2 2x = \dfrac{1+\cos 4x}{2}$ and $\cos^3 2x = \left(1-\sin^2 2x\right)\cos 2x$, the integrand becomes

$$\frac{1}{8}\int\left(\frac{1}{2}-\frac{1}{2}\cos 4x+\sin^2 2x\cos 2x\right)dx.$$

Integrating term by term,

$$\frac{1}{8}\left(\frac{x}{2}-\frac{\sin 4x}{8}+\frac{\sin^3 2x}{6}\right)+C = \boxed{\frac{x}{16}-\frac{\sin 4x}{64}+\frac{\sin^3 2x}{48}+C}.$$
