---
id: calc1-notes-varberg-calculus-c0268-q44
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 44
question_label: '44'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)
audit_notes:
- The source figure is reproduced as a vector SVG extracted from the source page (region [205.2,469,305.2,537.2] pt).
duplicate_of: calc1-notes-varberg-calculus-c0268-q47
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q47
- calc1-notes-varberg-calculus-c0268-q48
- calc1-notes-varberg-calculus-c0268-q46
---

## Problem

Find the area of the indicated inscribed or circumscribed polygon.

The figure shows the graph of $y = x^2+1$ with a shaded polygon.

![Graph of the function with a shaded polygon under it](/diagrams/calc1-notes-varberg-calculus-c0268-q44-fig1.svg)

## Hint

Identify from the figure whether the rectangles lie under or over the curve, then sum their areas.

## Solution

On a subinterval $[x_{i-1}, x_i]$ of width $\Delta x$, an inscribed rectangle has height $f(x_{i-1})$ and a circumscribed rectangle has height $f(x_i)$ when $f$ is increasing. Summing $f(x_i)\Delta x$ (or $f(x_{i-1})\Delta x$) over the subintervals shown gives the area of the polygon, with $f(x) = x^2+1$.

The exact number of subintervals and their widths are set by the figure, which is reproduced above, so the final numerical value can be determined from it.
