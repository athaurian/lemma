---
id: "calc2-slides-05-infinite-series-annotated-q22"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 22
question_label: "Example 1 (Section 9.8)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-annotated-q22.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 61)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find the Maclaurin series for $\sin x$ and prove that it represents $\sin x$ for all $x$.

## Hint

Compute the derivatives at $0$, note the pattern of period four, then bound the Taylor remainder with $|f^{(n+1)}(c)| \le 1$.

## Solution

Compute the derivatives and their values at $0$:

$$
\begin{aligned}
f(x) &= \sin x, & f(0) &= 0,\\
f'(x) &= \cos x, & f'(0) &= 1,\\
f''(x) &= -\sin x, & f''(0) &= 0,\\
f'''(x) &= -\cos x, & f'''(0) &= -1,\\
f^{(4)}(x) &= \sin x, & f^{(4)}(0) &= 0.
\end{aligned}
$$

The pattern repeats with period four, so the Maclaurin series is

$$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots = \sum_{k=0}^\infty \frac{(-1)^k x^{2k+1}}{(2k+1)!}.$$

To prove that it represents $\sin x$ for all $x$, use Taylor's formula with remainder

$$R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}x^{n+1}$$

for a number $c$ between $0$ and $x$. Since $|f^{(n+1)}(c)|$ is $|\cos c|$ or $|\sin c|$, it is at most $1$, so

$$|R_n(x)| \le \frac{|x|^{n+1}}{(n+1)!}.$$

But $\frac{x^n}{n!} \to 0$ for every $x$, because $\frac{x^n}{n!}$ is the $n$th term of the convergent series $\sum \frac{x^n}{n!}$. Hence $R_n(x) \to 0$, and the Maclaurin series represents $\sin x$ for all $x$.