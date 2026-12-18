---
id: "calc1-slides-06-q17"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 17
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q17.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(n genap, m sembarang bilangan) Carilah

$$\int \tan^{-\frac{3}{2}} x\sec^4 x\,dx$$

## Hint

The power of $\sec$ is even, so keep $\sec^2 x\,dx$ for the differential and rewrite the remaining $\sec^2 x$ as $1+\tan^2 x$.

## Solution

$$\int \tan^{-\frac{3}{2}} x\sec^4 x\,dx = \int \tan^{-\frac{3}{2}} x\left(1+\tan^2 x\right)\sec^2 x\,dx.$$

This splits into two power-rule integrals with $u = \tan x$, $du = \sec^2 x\,dx$,

$$\int u^{-\frac{3}{2}}\,du + \int u^{\frac{1}{2}}\,du = -2u^{-\frac{1}{2}} + \frac{2}{3}u^{\frac{3}{2}} + C.$$

Substituting back,

$$\int \tan^{-\frac{3}{2}} x\sec^4 x\,dx = \boxed{-2\tan^{-\frac{1}{2}} x+\frac{2}{3}\tan^{\frac{3}{2}} x+C}.$$
