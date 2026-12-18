---
id: "calc1-notes-varberg-calculus-c0428-q10"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Section 7.9 Chapter Review"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 65
question_label: "7.9 Review Exercise 65"
points: null
language: "en"
topics:
  - "derivatives"
proposed_topics:
  - "euler-method"
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q10.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The book prints no answer key for the review exercises, so the result was checked with SymPy."
---

## Problem

Use Euler's Method to approximate the solution of
$$y' = xy^3 + 1, \qquad y(0) = -1,$$
with $h = 0.2$ over the interval $[0, 1]$.

## Hint

Euler's Method: $y_{n+1} = y_n + h f(x_n, y_n)$ with $f(x,y) = xy^3+1$, starting at $(0,-1)$ and taking five steps of size $0.2$.

## Solution

With $f(x,y) = xy^3+1$, $h = 0.2$ and $(x_0, y_0) = (0, -1)$, iterate $y_{n+1} = y_n + 0.2\,f(x_n, y_n)$:

| $n$ | $x_n$ | $y_n$ | $f(x_n,y_n)$ | $y_{n+1}$ |
| --- | --- | --- | --- | --- |
| 0 | 0.0 | $-1$ | 1 | $-0.8$ |
| 1 | 0.2 | $-0.8$ | 0.8976 | $-0.620480$ |
| 2 | 0.4 | $-0.620480$ | 0.904447 | $-0.439591$ |
| 3 | 0.6 | $-0.439591$ | 0.949032 | $-0.249784$ |
| 4 | 0.8 | $-0.249784$ | 0.987532 | $-0.052278$ |

So $y(1) \approx \boxed{-0.0523}$. The values increase toward $0$ as $x$ grows, since $y' = xy^3+1 > 0$ on this interval for $-1 \le y \le 0$.
