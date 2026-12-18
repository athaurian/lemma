---
id: "calc1-slides-06-q09"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 9
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q09.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(n ganjil) Carilah

$$\int \sin^5 x\,dx$$

## Hint

For an odd power, split off one factor $\sin x$ and rewrite the remaining even power with $\sin^2 x = 1-\cos^2 x$. Then substitute $u = \cos x$.

## Solution

$$\int \sin^5 x\,dx = \int \sin^4 x\sin x\,dx = \int \left(1-\cos^2 x\right)^2\sin x\,dx.$$

Let $u = \cos x$, so $du = -\sin x\,dx$. Then

$$\int \left(1-\cos^2 x\right)^2\sin x\,dx = -\int \left(1-u^2\right)^2 du = -\int\left(1-2u^2+u^4\right)du,$$

which equals

$$-u + \frac{2}{3}u^3 - \frac{1}{5}u^5 + C.$$

Substituting back,

$$\int \sin^5 x\,dx = \boxed{-\cos x + \frac{2}{3}\cos^3 x - \frac{1}{5}\cos^5 x + C}.$$
