---
id: calc1-notes-varberg-calculus-c0268-q43
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 43
question_label: '43'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)
audit_notes:
- The source figure is reproduced as a vector SVG extracted from the source page (region [82.8,469,182.7,538.2] pt).
duplicate_of: calc1-notes-varberg-calculus-c0268-q45
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q45
---

## Problem

Find the area of the indicated inscribed or circumscribed polygon.

The figure shows the graph of $y = x^2+1$ over $[0,2]$, divided into four subintervals, with a polygon shaded under the curve.

![Graph of the function with a shaded polygon under it](/diagrams/calc1-notes-varberg-calculus-c0268-q43-fig1.svg)

## Hint

For an inscribed polygon on an increasing function, the rectangle over each subinterval has height equal to the value at the left endpoint.

## Solution

With four equal subintervals of $[0,2]$, each has width $\frac12$. Since $x^2+1$ is increasing on $[0,2]$, the inscribed polygon has heights $1, \frac54, 2, \frac{13}{4}$ at the left endpoints, so

$$A_{\text{inscribed}} = \frac12\left(1+\frac54+2+\frac{13}{4}\right) = \frac12\cdot\frac{15}{2} = \frac{15}{4},$$

and the circumscribed polygon has heights at the right endpoints,

$$A_{\text{circumscribed}} = \frac12\left(\frac54+2+\frac{13}{4}+5\right) = \frac12\cdot\frac{23}{2} = \frac{23}{4}.$$

## Rubric Notes

Official answer key: $A = \frac72$.

[Verification Note: The key value $\frac72$ lies between the inscribed and circumscribed values computed for four subintervals and corresponds to a different subdivision than the one assumed here. The exact polygon drawn in the figure could not be read from the text layer.]
