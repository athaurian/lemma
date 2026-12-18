---
id: "calc1-notes-varberg-calculus-c0268-q108"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 294 / book p. 289)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
audit_notes:
  - "The source figure is reproduced as a vector SVG extracted from the source page (region [83,230.5,186.2,315.5] pt)."
---

## Problem

Find a formula for and graph the accumulation function $A(x)$ that is equal to the indicated area.

The figure shows the area under a line from $x = 1$ to $x$ shaded, labeled $A(x)$, with $x \ge 1$.

![Graph of the area under the line from 1 to x, labeled A(x)](/diagrams/calc1-notes-varberg-calculus-c0268-q108-fig1.svg)

## Hint

The height of the line at $t$ is $t-1$, so $A(x) = \int_1^x (t-1)\,dt$.

## Solution

$$A(x) = \int_1^x (t-1)\,dt = \left[\frac{(t-1)^2}{2}\right]_1^x = \boxed{\frac12(x-1)^2}.$$

The graph is a parabola opening upward with vertex at $(1,0)$, increasing for $x \ge 1$.

## Rubric Notes

Official answer key: $A(x) = \frac12(x-1)^2$, $x \ge 1$ (with its graph).
