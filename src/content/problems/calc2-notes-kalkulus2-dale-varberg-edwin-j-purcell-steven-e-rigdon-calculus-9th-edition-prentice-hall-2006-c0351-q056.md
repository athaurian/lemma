---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q056
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 56
question_label: '56'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 356 / book p. 347)
has_diagram: false
---
## Problem

56. Refer to Problem 49. Draw the graphs of $f$ and $g$ using the same axes. Then draw the graphs of $f'$ and $g'$ using the same axes.

## Hint

Use $f(x) = x^{x^2}$ and $g(x) = x^{x^x}$ from Problem 49. Locate where each is increasing or decreasing before sketching.

## Solution

Write $f(x) = x^{x^2} = e^{x^2\ln x}$ and $g(x) = x^{x^x} = e^{x^x\ln x}$ on $(0,\infty)$.

**The graphs of $f$ and $g$.**

- As $x \to 0^+$: $x^2\ln x \to 0$, so $f(x) \to 1$; and $x^x \to 1$, so $g(x) \approx x \to 0$.
- $f(1) = g(1) = 1$ and $f(2) = g(2) = 2^4 = 16$. For $x$ between 1 and 2 the exponent $x^2$ exceeds $x^x$, so $f > g$ there; for $x > 2$ the reverse holds and $g$ overtakes $f$ dramatically ($g(3) \approx 7.6\times10^{12}$ against $f(3) = 19683$).
- Both grow without bound as $x \to \infty$.

**The graphs of $f'$ and $g'$.** Differentiating,

$$f'(x) = x^{x^2}\,x(1 + 2\ln x), \qquad g'(x) = x^{(x^x)}\left[x^x(1+\ln x)\ln x + x^{x-1}\right].$$

- $f'$ is negative on $(0, e^{-1/2})$, zero at $x = e^{-1/2} \approx 0.607$, and positive afterwards: $f$ dips to its minimum $e^{-1/(2e)} \approx 0.832$ and then rises. The graph of $f'$ crosses the x-axis once, at $x = e^{-1/2}$.
- $g'$ is positive for every $x > 0$ (both terms in the bracket are positive where $\ln x > -1$, and for very small $x$ the term $x^{x-1}$ dominates), so the graph of $g'$ stays above the x-axis and grows rapidly for large $x$.
