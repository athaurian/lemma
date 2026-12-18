---
id: calc1-slides-06-q14
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - Teknik Pengintegralan
paper_slug: calc1-slides-06-teknik-pengintegralan
question_number: 14
question_label: Contoh 1
points: null
language: id
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-06-q14.py
source_files:
- calc_01/slides/06_teknik_pengintegralan.pdf (p. 27)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q24
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q22
---

## Problem

Carilah

$$\int \sin 2x\cos 3x\,dx$$

## Hint

Use the product-to-sum identity $\sin A\cos B = \dfrac{1}{2}\left[\sin(A+B)+\sin(A-B)\right]$.

## Solution

With $A = 2x$ and $B = 3x$,

$$\sin 2x\cos 3x = \frac{1}{2}\left[\sin 5x+\sin(-x)\right] = \frac{1}{2}\left(\sin 5x-\sin x\right).$$

Then

$$\int \sin 2x\cos 3x\,dx = \frac{1}{2}\int\sin 5x\,dx - \frac{1}{2}\int\sin x\,dx = \frac{1}{10}\int\sin 5x\,(5\,dx) - \frac{1}{2}\int\sin x\,dx,$$

which integrates to

$$\boxed{-\frac{1}{10}\cos 5x+\frac{1}{2}\cos x+C}.$$
