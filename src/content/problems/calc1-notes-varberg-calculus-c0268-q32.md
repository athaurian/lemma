---
id: "calc1-notes-varberg-calculus-c0268-q32"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
audit_notes:
  - "The problem refers to diagrams in Figure 12, which are vector drawings and are not reproduced in this entry."
references:
  - kind: figure
    label: Figure 12
    source: Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 275

---

## Problem

Use the diagrams in Figure 12 to establish Formulas 1 and 3.

## Hint

Interpret the diagrams as dissections of rectangles: count the units in a staircase, and dissect a square into L-shaped layers.

## Solution

Formula 1, $1+2+\dots+n = \frac{n(n+1)}{2}$: a staircase with rows $1, 2, \dots, n$ consists of $\frac{n(n+1)}{2}$ unit cells. Two such staircases fit together into an $n \times (n+1)$ rectangle, which has $n(n+1)$ cells. Dividing by two proves the formula.

Formula 3, $1^3+2^3+\dots+n^3 = \left[\frac{n(n+1)}{2}\right]^2$: the square with side $1+2+\dots+n$ can be dissected into $n$ nested L-shaped pieces. The $k$-th L-shaped piece has $(2k-1)$ arms of length $k$, so its area is $k^2 \cdot (2k-1) + \dots$ a direct count gives $k^3$. Summing the pieces gives $\sum k^3 = \left(\sum k\right)^2$.
