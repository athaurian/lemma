---
id: "calc1-slides-06-q15"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 15
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q15.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int \cot^4 x\,dx$$

## Hint

Write $\cot^4 x = \cot^2 x\left(\csc^2 x-1\right)$ and use that $\dfrac{d}{dx}\cot x = -\csc^2 x$.

## Solution

$$\int \cot^4 x\,dx = \int \cot^2 x\left(\csc^2 x-1\right)dx = \int\cot^2 x\csc^2 x\,dx - \int\cot^2 x\,dx.$$

For the first integral, let $u = \cot x$ with $du = -\csc^2 x\,dx$. For the second one, use $\cot^2 x = \csc^2 x-1$,

$$\int\cot^2 x\,dx = \int\left(\csc^2 x-1\right)dx = -\cot x - x.$$

Putting both together,

$$\int \cot^4 x\,dx = \boxed{-\frac{1}{3}\cot^3 x+\cot x+x+C}.$$
