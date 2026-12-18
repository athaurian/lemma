---
id: calc1-slides-06-q30
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - Teknik Pengintegralan
paper_slug: calc1-slides-06-teknik-pengintegralan
question_number: 30
question_label: Contoh 4
points: null
language: id
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-06-q30.py
source_files:
- calc_01/slides/06_teknik_pengintegralan.pdf (p. 49)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q51
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q51
- calc1-slides-07-integral-tentu-q14
- calc1-slides-06-q29
---

## Problem

Carilah

$$\int \frac{6x^2-3x+1}{(4x+1)(x^2+1)}\,dx$$

## Hint

Use $\dfrac{A}{4x+1}+\dfrac{Bx+C}{x^2+1}$ for the single quadratic factor.

## Solution

Set

$$\frac{6x^2-3x+1}{(4x+1)(x^2+1)} = \frac{A}{4x+1}+\frac{Bx+C}{x^2+1}.$$

Multiplying by $(4x+1)(x^2+1)$,

$$6x^2-3x+1 = A(x^2+1)+(Bx+C)(4x+1).$$

Substituting $x = -\dfrac{1}{4}$, $x = 0$ and $x = 1$ yields $A = 2$, $B = 1$ and $C = -1$. Then

$$\int\frac{6x^2-3x+1}{(4x+1)(x^2+1)}\,dx = \int\frac{2\,dx}{4x+1}+\int\frac{x-1}{x^2+1}\,dx,$$

and splitting the second integral,

$$= \frac{1}{2}\int\frac{4\,dx}{4x+1}+\frac{1}{2}\int\frac{2x\,dx}{x^2+1}-\int\frac{dx}{x^2+1} = \boxed{\frac{1}{2}\ln|4x+1|+\frac{1}{2}\ln\left(x^2+1\right)-\tan^{-1}x+C}.$$
