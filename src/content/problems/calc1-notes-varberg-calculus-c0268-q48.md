---
id: calc1-notes-varberg-calculus-c0268-q48
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 48
question_label: '48'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)
audit_notes:
- The source figure is reproduced as a vector SVG extracted from the source page (region [205,678.5,305.2,752] pt).
duplicate_of: calc1-notes-varberg-calculus-c0268-q47
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q47
- calc1-notes-varberg-calculus-c0268-q46
- calc1-notes-varberg-calculus-c0268-q44
---

## Problem

Find the area of the indicated inscribed or circumscribed polygon.

The figure shows the graph of $y = x+1$ with a shaded polygon.

![Graph of the function with a shaded polygon under it](/diagrams/calc1-notes-varberg-calculus-c0268-q48-fig1.svg)

## Hint

Sum the rectangle areas over the subintervals shown, using the endpoint heights determined by whether the polygon is inscribed or circumscribed.

## Solution

For $f(x) = x+1$ on a partition of $[0,2]$ into subintervals of width $\Delta x$, the inscribed polygon has area $\sum f(x_{i-1})\Delta x$ and the circumscribed polygon has area $\sum f(x_i)\Delta x$. Summing over the subintervals shown in the figure gives the required area.

The number of subintervals is fixed by the figure, which is reproduced above, so the final numerical value can be determined from it.
