---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q437
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

37. Describe what happens to the slope of the tangent line to the graph of $y = \sin^{-1} x$ at the point $c$ if $c$ approaches $1$ from the left.

## Hint

Differentiate $y = \sin^{-1} x$ and examine $\frac{1}{\sqrt{1-c^2}}$ as $c\to1^-$.

## Solution

For $-1 < x < 1$,

$$\frac{dy}{dx} = \frac{1}{\sqrt{1-x^2}}.$$

At $x = c$ the slope of the tangent line is

$$m(c) = \frac{1}{\sqrt{1-c^2}}.$$

As $c$ approaches $1$ from the left, $1-c^2 \to 0^{+}$, so $\sqrt{1-c^2}\to 0^{+}$ and

$$m(c) \to +\infty.$$

The tangent line becomes steeper without bound and approaches the vertical line $x = 1$: the graph of $y = \sin^{-1} x$ has a vertical tangent at the endpoint $\left(1,\frac{\pi}{2}\right)$.
