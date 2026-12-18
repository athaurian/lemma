---
id: calc1-notes-varberg-calculus-c0329-q16
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 26
question_label: 6.1 Exercise 26
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q16.py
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
- calc1-notes-varberg-calculus-c0329-q15
- calc1-notes-varberg-calculus-c0329-q14
- calc1-notes-varberg-calculus-c0329-q13
- calc1-notes-varberg-calculus-c0329-q12
- calc1-notes-varberg-calculus-c0329-q11
- calc1-notes-varberg-calculus-c0329-q10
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

$x = y^2 - 2y$, $x - y - 4 = 0$.

In Problems 11-30, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

## Hint

Write the line as $x = y + 4$ and find where it meets the parabola.

## Solution

With $x = y + 4$, intersections satisfy $y^2 - 2y = y + 4$, i.e. $y^2 - 3y - 4 = 0$, so $y = -1, 4$. On this interval the line is to the right of the parabola:
$$
A = \int_{-1}^{4} \left((y + 4) - (y^2 - 2y)\right)dy = \int_{-1}^{4} (-y^2 + 3y + 4)\,dy
= \left[-\frac{y^3}{3} + \frac{3y^2}{2} + 4y\right]_{-1}^{4} = \boxed{\frac{125}{6}}.
$$
The region spans $5$ vertically and up to about $6$ horizontally, so $\frac{125}{6} \approx 20.8$ is plausible.
