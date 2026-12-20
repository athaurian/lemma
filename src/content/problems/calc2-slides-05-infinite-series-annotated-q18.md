---
id: "calc2-slides-05-infinite-series-annotated-q18"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 18
question_label: "Example 2 (Section 9.6)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-annotated-q18.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 48)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

What is the convergence set for

$$\sum_{n=0}^\infty \frac{x^n}{(n+1)2^n} = 1 + \frac{1}{2}\frac{x}{2} + \frac{1}{3}\frac{x^2}{2^2} + \frac{1}{4}\frac{x^3}{2^3} + \cdots$$

## Hint

Apply the Absolute Ratio Test with $a_n = \frac{x^n}{(n+1)2^n}$, then test the endpoints $x = 2$ and $x = -2$ separately.

## Solution

Terms can be negative when $x$ is negative, so test for absolute convergence first:

$$\rho = \lim_{n\to\infty} \left| \frac{x^{n+1}}{(n+2)2^{n+1}} \div \frac{x^n}{(n+1)2^n} \right| = \lim_{n\to\infty} \frac{|x|}{2}\cdot\frac{n+1}{n+2} = \frac{|x|}{2}.$$

The series converges absolutely when $\rho = \frac{|x|}{2} < 1$, and diverges when $\frac{|x|}{2} > 1$. Absolute convergence implies convergence. So it converges for $|x| < 2$ and diverges for $|x| > 2$.

At the endpoints the Ratio Test fails.

- $x = 2$: the series becomes $\sum_{n=0}^\infty \frac{2^n}{(n+1)2^n} = \sum_{n=0}^\infty \frac{1}{n+1}$, the harmonic series, which diverges.
- $x = -2$: the series becomes $\sum_{n=0}^\infty \frac{(-2)^n}{(n+1)2^n} = \sum_{n=0}^\infty \frac{(-1)^n}{n+1}$, the alternating harmonic series, which converges.

Therefore the convergence set is $[-2, 2)$.