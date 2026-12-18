---
id: calc1-slides-07-integral-tentu-q12
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 07 Integral Tentu
paper_slug: calc1-slides-07-integral-tentu
question_number: 12
question_label: Contoh 2
points: null
language: id
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-07-integral-tentu-q12.py
source_files:
- calc_01/slides/07_integral_tentu.pdf (p. 33)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The slide's displayed answer omits the chain-rule factor 3x^2. The solution here applies the chain rule.
duplicate_of: null
also_appeared_in:
- calc1-slides-07-integral-tentu-q11
---

## Problem

Carilah $\dfrac{d}{dx}\int_1^{x^3} \dfrac{t^2}{t^2+17}\,dt$.

## Hint

Apply the first Fundamental Theorem of Calculus together with the chain rule, because the upper limit $x^3$ is itself a function of $x$.

## Solution

Let $F(u) = \int_1^u \frac{t^2}{t^2+17}\,dt$. The integrand is continuous everywhere, so $F'(u) = \frac{u^2}{u^2+17}$. With $u = x^3$,

$$\frac{d}{dx} F(x^3) = F'(x^3)\cdot 3x^2 = \frac{(x^3)^2}{(x^3)^2+17}\cdot 3x^2 = \boxed{\frac{3x^8}{x^6+17}}.$$
