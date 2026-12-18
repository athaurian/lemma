---
id: "calc1-slides-06-q01"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 1
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q01.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Carilah

$$\int \frac{3}{\sqrt{5-9x^2}}\,dx$$

## Hint

Substitute $u = 3x$ so the integrand becomes $\dfrac{1}{\sqrt{5-u^2}}$, then use the arcsine formula $\displaystyle\int\frac{du}{\sqrt{a^2-u^2}} = \sin^{-1}\frac{u}{a}+C$.

## Solution

Let $u = 3x$, so $du = 3\,dx$ and

$$\int \frac{3}{\sqrt{5-9x^2}}\,dx = \int \frac{du}{\sqrt{5-u^2}}.$$

With $a = \sqrt{5}$,

$$\int \frac{du}{\sqrt{5-u^2}} = \sin^{-1}\frac{u}{\sqrt{5}} + C = \boxed{\sin^{-1}\frac{3x}{\sqrt{5}} + C}.$$

Differentiating confirms the result: $\dfrac{d}{dx}\sin^{-1}\dfrac{3x}{\sqrt{5}} = \dfrac{3}{\sqrt{5-9x^2}}$.
