---
id: "calc2-slides-05-infinite-series-annotated-q23"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 23
question_label: "Example 3 (Section 9.8)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-annotated-q23.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (pp. 63-64)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find the Maclaurin series for $f(x) = \cosh x$ in two different ways, and show that it represents $\cosh x$ for all $x$.

## Hint

For Method 1 compute derivatives at $0$ and bound the remainder using $|\cosh x| \le e^{|x|}$ and $|\sinh x| \le e^{|x|}$. For Method 2 use $\cosh x = \frac{e^x + e^{-x}}{2}$.

## Solution

Method 1 (direct). Compute the derivatives:

$$
\begin{aligned}
f(x) &= \cosh x, & f(0) &= 1,\\
f'(x) &= \sinh x, & f'(0) &= 0,\\
f''(x) &= \cosh x, & f''(0) &= 1,\\
f'''(x) &= \sinh x, & f'''(0) &= 0.
\end{aligned}
$$

The even derivatives are $\cosh x$ and the odd derivatives are $\sinh x$, so

$$\cosh x = 1 + \frac{x^2}{2!} + \frac{x^4}{4!} + \frac{x^6}{6!} + \cdots = \sum_{k=0}^\infty \frac{x^{2k}}{(2k)!}.$$

To show it represents $\cosh x$ for all $x$, let $B$ be an arbitrary number and suppose $|x| \le B$. Then

$$|\cosh x| = \left| \frac{e^x + e^{-x}}{2} \right| \le \frac{e^x}{2} + \frac{e^{-x}}{2} \le \frac{e^B}{2} + \frac{e^B}{2} = e^B.$$

By similar reasoning $|\sinh x| \le e^B$. Since $f^{(n+1)}(x)$ is either $\cosh x$ or $\sinh x$,

$$|R_n(x)| = \left| \frac{f^{(n+1)}(c)x^{n+1}}{(n+1)!} \right| \le \frac{e^B |x|^{n+1}}{(n+1)!},$$

which converges to $0$ as $n\to\infty$, exactly as in Example 1. Hence the series represents $\cosh x$ for all $x$.

Method 2 (using $e^x$). Use $\cosh x = \frac{e^x + e^{-x}}{2}$. From Example 3 of Section 9.7,

$$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} + \cdots, \qquad e^{-x} = 1 - x + \frac{x^2}{2!} - \frac{x^3}{3!} + \frac{x^4}{4!} - \cdots.$$

Adding these two series cancels the odd powers, and dividing by $2$ gives

$$\cosh x = 1 + \frac{x^2}{2!} + \frac{x^4}{4!} + \frac{x^6}{6!} + \cdots,$$

the same result as before.