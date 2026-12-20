---
id: "calc2-slides-05-infinite-series-annotated-q24"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 24
question_label: "Example 4 (Section 9.8)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-annotated-q24.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 65)"
rubric_files: []
references:
  - kind: "problem"
    label: "Example 3 (Section 9.8)"
    id: "calc2-slides-05-infinite-series-annotated-q23"
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find the Maclaurin series for $\sinh x$ and show that it represents $\sinh x$ for all $x$.

## Hint

Differentiate the Maclaurin series of $\cosh x$ term by term and use the term-by-term differentiation theorem for power series.

## Solution

The Maclaurin series of $\cosh x$ is

$$\cosh x = 1 + \frac{x^2}{2!} + \frac{x^4}{4!} + \frac{x^6}{6!} + \cdots, \qquad -\infty < x < \infty,$$

and it represents $\cosh x$ for all $x$ (Example 3). Differentiating term by term with Theorem 9.7A gives

$$\sinh x = \frac{d}{dx}(\cosh x) = x + \frac{x^3}{3!} + \frac{x^5}{5!} + \frac{x^7}{7!} + \cdots = \sum_{k=0}^\infty \frac{x^{2k+1}}{(2k+1)!}.$$

Because a power series may be differentiated term by term inside its interval of convergence, and the series for $\cosh x$ converges for every $x$, the resulting series represents $\sinh x$ for all $x$.

Directly, the derivatives of $\sinh x$ cycle as $\sinh x, \cosh x$, with values $0, 1, 0, 1, \ldots$ at $0$, which gives the same series.