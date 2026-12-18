---
id: calc1-notes-varberg-calculus-c0329-q10
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 20
question_label: 6.1 Exercise 20
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q10.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q20
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q20
- calc1-notes-varberg-calculus-c0329-q19
- calc1-notes-varberg-calculus-c0329-q18
- calc1-notes-varberg-calculus-c0329-q17
- calc1-notes-varberg-calculus-c0329-q16
- calc1-notes-varberg-calculus-c0329-q15
- calc1-notes-varberg-calculus-c0329-q14
- calc1-notes-varberg-calculus-c0329-q13
- calc1-notes-varberg-calculus-c0329-q12
- calc1-notes-varberg-calculus-c0329-q11
- calc1-notes-varberg-calculus-c0329-q09
- calc1-notes-varberg-calculus-c0329-q08
- calc1-notes-varberg-calculus-c0329-q07
- calc1-notes-varberg-calculus-c0329-q06
- calc1-notes-varberg-calculus-c0329-q05
- calc1-notes-varberg-calculus-c0329-q04
- calc1-notes-varberg-calculus-c0329-q03
- calc1-notes-varberg-calculus-c0329-q02
- calc1-notes-varberg-calculus-c0329-q01
---

## Problem

$y = \sqrt{x}$, $y = x - 4$, $x = 0$.

In Problems 11-30, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

## Hint

The curve and the line meet where $\sqrt{x} = x - 4$ (the valid root has $x \ge 4$); $x=0$ is the left boundary.

## Solution

The three curves enclose a region whose left edge is the $y$-axis, with top $y = \sqrt{x}$ and bottom $y = x - 4$ up to their intersection.
Solving $\sqrt{x} = x - 4$: $x = x^2 - 8x + 16$, so $x^2 - 9x + 16 = 0$ and $x = \frac{9 \pm \sqrt{17}}{2}$; only $x = \frac{9+\sqrt{17}}{2}$ satisfies $x \ge 4$.
$$
A = \int_0^{\frac{9+\sqrt{17}}{2}} \left(\sqrt{x} - x + 4\right)dx
= \left[\frac{2}{3}x^{3/2} - \frac{x^2}{2} + 4x\right]_0^{\frac{9+\sqrt{17}}{2}} = \boxed{\frac{121 + 17\sqrt{17}}{12}} \approx 15.92.
$$
The region spans about $6.6$ horizontally and $4$ vertically at the widest, so $15.92$ is plausible.
