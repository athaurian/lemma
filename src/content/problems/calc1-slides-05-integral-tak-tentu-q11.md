---
id: calc1-slides-05-integral-tak-tentu-q11
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 05 Integral Tak Tentu
paper_slug: calc1-slides-05-integral-tak-tentu
question_number: 11
question_label: Latihan 6
points: null
language: id
topics:
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-05-integral-tak-tentu-q11.py
source_files:
- calc_01/slides/05_integral_tak_tentu.pdf (p. 18)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-slides-05-integral-tak-tentu-q12
also_appeared_in:
- calc1-slides-05-integral-tak-tentu-q12
---

## Problem

Selesaikan integral tak tentu berikut:

$$\int \left(5 - u^2\right)^{-1/2} du$$

## Hint

Write the integrand as $\dfrac{1}{\sqrt{5 - u^2}}$ and match it to the standard arcsine form $\int \dfrac{dx}{\sqrt{a^2 - x^2}} = \arcsin\dfrac{x}{a} + C$ with $a = \sqrt{5}$.

## Solution

Since $\left(5 - u^2\right)^{-1/2} = \dfrac{1}{\sqrt{5 - u^2}}$, the integrand has the arcsine form with $a = \sqrt{5}$:

$$\int \frac{du}{\sqrt{5 - u^2}} = \boxed{\arcsin\frac{u}{\sqrt{5}} + C}, \qquad -\sqrt{5} < u < \sqrt{5}.$$

Differentiating confirms the answer: $\dfrac{d}{du}\arcsin\dfrac{u}{\sqrt{5}} = \dfrac{1/\sqrt{5}}{\sqrt{1 - u^2/5}} = \dfrac{1}{\sqrt{5 - u^2}}$.
