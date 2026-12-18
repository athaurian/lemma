---
id: calc1-notes-varberg-calculus-c0268-q233
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.4
paper_slug: calc1-notes-varberg-calculus-c0268-ps54
question_number: 64
question_label: '64'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)
audit_notes:
- Figure 5 is a vector drawing and is not reproduced.
duplicate_of: calc1-notes-varberg-calculus-c0268-q232
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q232
references:
  - kind: figure
    label: Figure 5
    source: Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 304

---

## Problem

Figure 5 shows the graph of a function $f$ that has a continuous third derivative. The dashed lines are tangent to the graph of $y = f(x)$ at the points $(0,2)$ and $(4,1)$. Based on what is shown, tell, if possible, whether the following integrals are positive, negative, or zero.

(a) $\displaystyle\int_0^4 f(x)\,dx$

(b) $\displaystyle\int_0^4 f'(x)\,dx$

(c) $\displaystyle\int_0^4 f''(x)\,dx$

(d) $\displaystyle\int_0^4 f'''(x)\,dx$

## Hint

Use that $\int f' = f(b)-f(a)$, $\int f'' = f'(b)-f'(a)$ and $\int f''' = f''(b)-f''(a)$, and read slopes and concavity from the tangents.

## Solution

(a) The graph runs from $y = 2$ to $y = 1$ above the axis, so the area is positive.

(b) $\int_0^4 f'(x)dx = f(4)-f(0) = 1-2 = \boxed{-1}$, negative.

(c) $\int_0^4 f''(x)dx = f'(4)-f'(0)$. The sign is that of the change in slope between the two tangents, read from the figure.

(d) $\int_0^4 f'''(x)dx = f''(4)-f''(0)$, the change in concavity between the two tangent points, read from the figure.

For (c) and (d) the figure fixes the signs of the slope and concavity changes, but it is not reproduced here, so they cannot be stated.
