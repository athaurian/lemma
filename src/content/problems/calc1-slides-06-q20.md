---
id: "calc1-slides-06-q20"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 20
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q20.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int \frac{dx}{x-\sqrt{x}}$$

## Hint

The integrand involves $\sqrt{x}$, so substitute $u = \sqrt{x}$. Then $u^2 = x$ and $2u\,du = dx$.

## Solution

Let $u = \sqrt{x}$, so $u^2 = x$ and $2u\,du = dx$. Then

$$\int \frac{dx}{x-\sqrt{x}} = \int \frac{2u\,du}{u^2-u} = 2\int \frac{du}{u-1} = 2\ln|u-1|+C.$$

Substituting back,

$$\int \frac{dx}{x-\sqrt{x}} = \boxed{2\ln\left|\sqrt{x}-1\right|+C}.$$
