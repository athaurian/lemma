---
id: calc1-slides-06-q29
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - Teknik Pengintegralan
paper_slug: calc1-slides-06-teknik-pengintegralan
question_number: 29
question_label: Contoh 3
points: null
language: id
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-06-q29.py
source_files:
- calc_01/slides/06_teknik_pengintegralan.pdf (p. 48)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q51
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q51
- calc1-slides-07-integral-tentu-q14
- calc1-slides-06-q30
---

## Problem

Carilah

$$\int \frac{3x^2-8x+13}{(x+3)(x-1)^2}\,dx$$

## Hint

One linear factor is simple and the other is repeated, so use $\dfrac{A}{x+3}+\dfrac{B}{x-1}+\dfrac{C}{(x-1)^2}$.

## Solution

Decompose the integrand,

$$\frac{3x^2-8x+13}{(x+3)(x-1)^2} = \frac{A}{x+3}+\frac{B}{x-1}+\frac{C}{(x-1)^2},$$

so that

$$3x^2-8x+13 = A(x-1)^2+B(x+3)(x-1)+C(x+3).$$

Substituting $x = 1$ yields $C = 2$, substituting $x = -3$ yields $A = 4$, and substituting $x = 0$ yields $13 = A-3B+3C = 4-3B+6$, so $B = -1$. Then

$$\int\frac{3x^2-8x+13}{(x+3)(x-1)^2}\,dx = \int\frac{4\,dx}{x+3}-\int\frac{dx}{x-1}+2\int\frac{dx}{(x-1)^2},$$

which equals

$$\boxed{4\ln|x+3|-\ln|x-1|-\frac{2}{x-1}+C}.$$
