---
id: calc1-notes-varberg-calculus-c0268-q232
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.4
paper_slug: calc1-notes-varberg-calculus-c0268-ps54
question_number: 63
question_label: '63'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)
audit_notes:
- Figure 4 is a vector drawing and is not reproduced.
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q233
references:
  - kind: figure
    label: Figure 4
    source: Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 304

---

## Problem

Figure 4 shows the graph of a function $f$ that has a continuous third derivative. The dashed lines are tangent to the graph of $y = f(x)$ at the points $(0,2)$ and $(3,0)$. Based on what is shown, tell, if possible, whether the following integrals are positive, negative, or zero.

(a) $\displaystyle\int_0^3 f(x)\,dx$

(b) $\displaystyle\int_0^3 f'(x)\,dx$

(c) $\displaystyle\int_0^3 f''(x)\,dx$

(d) $\displaystyle\int_0^3 f'''(x)\,dx$

## Hint

Use that $\int f' = f(b)-f(a)$, $\int f'' = f'(b)-f'(a)$ and $\int f''' = f''(b)-f''(a)$, and read slopes and concavity from the tangents.

## Solution

(a) On $[0,3]$ the graph runs from $y = 2$ down to $y = 0$ without crossing the axis, so the area is positive.

(b) $\int_0^3 f'(x)dx = f(3)-f(0) = 0-2 = -2$, negative.

(c) $\int_0^3 f''(x)dx = f'(3)-f'(0)$. The tangent at $(0,2)$ rises while the tangent at $(3,0)$ is flat or falling, so the difference is negative.

(d) $\int_0^3 f'''(x)dx = f''(3)-f''(0)$. The graph is concave down at $0$ and concave up at $3$, so $f''(3) > f''(0)$ and the integral is positive.

## Rubric Notes

Official answer key: (a) positive. (b) negative. (c) negative. (d) positive.
