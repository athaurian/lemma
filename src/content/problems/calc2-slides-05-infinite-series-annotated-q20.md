---
id: "calc2-slides-05-infinite-series-annotated-q20"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 20
question_label: "Example 1 (Section 9.7)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-annotated-q20.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 54)"
rubric_files: []
references:
  - kind: "theorem"
    label: "Theorem A (Section 9.7)"
    source: "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf"
    page: 53
    excerpt: 'Suppose that $S(x)$ is the sum of a power series on an interval $I$.'
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Apply Theorem A to the geometric series

$$\frac{1}{1-x} = 1 + x + x^2 + x^3 + \cdots, \qquad -1 < x < 1$$

to obtain formulas for two new series.

## Hint

Differentiate the geometric series term by term for one formula and integrate it term by term for the other.

## Solution

Differentiating term by term gives

$$\frac{d}{dx}\left(\frac{1}{1-x}\right) = \frac{1}{(1-x)^2} = 1 + 2x + 3x^2 + 4x^3 + \cdots = \sum_{n=1}^\infty n x^{n-1}, \qquad -1 < x < 1.$$

Integrating term by term from $0$ to $x$ gives

$$\int_0^x \frac{dt}{1-t} = -\ln(1-x) = x + \frac{x^2}{2} + \frac{x^3}{3} + \frac{x^4}{4} + \cdots = \sum_{n=1}^\infty \frac{x^n}{n}, \qquad -1 < x < 1.$$

Replacing $x$ by $-x$ in the second formula and multiplying by $-1$ yields

$$\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \cdots, \qquad -1 < x < 1.$$