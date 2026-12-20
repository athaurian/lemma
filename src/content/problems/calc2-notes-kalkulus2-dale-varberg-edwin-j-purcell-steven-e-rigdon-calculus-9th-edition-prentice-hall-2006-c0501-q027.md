---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q027"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 27
question_label: "9.8 Exercise 27"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q027.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

27. Recall that

$$\sin^{-1} x = \int_0^x \frac{1}{\sqrt{1 - t^2}} \, dt$$

Find the first four nonzero terms in the Maclaurin series for $\sin^{-1} x$.

## Hint

Expand $(1 - t^2)^{-1/2}$ with the binomial series and integrate term by term.

## Solution

By the binomial series with $p = -\frac{1}{2}$ and $u = -t^2$,

$$\frac{1}{\sqrt{1 - t^2}} = (1 - t^2)^{-1/2} = 1 + \frac{t^2}{2} + \frac{3t^4}{8} + \frac{5t^6}{16} + \cdots,$$

since the coefficients are $1$, $-\frac{1}{2}(-1) = \frac{1}{2}$, $\frac{\left(-\frac{1}{2}\right)\left(-\frac{3}{2}\right)}{2}(-1)^2 = \frac{3}{8}$, and $\frac{\left(-\frac{1}{2}\right)\left(-\frac{3}{2}\right)\left(-\frac{5}{2}\right)}{6}(-1)^3 = \frac{5}{16}$. Integrating term by term,

$$
\begin{aligned}
\sin^{-1} x &= \int_0^x \left(1 + \frac{t^2}{2} + \frac{3t^4}{8} + \frac{5t^6}{16} + \cdots\right) dt \\
&= x + \frac{x^3}{6} + \frac{3x^5}{40} + \frac{5x^7}{112} + \cdots
\end{aligned}
$$

The first four nonzero terms are $x$, $\frac{x^3}{6}$, $\frac{3x^5}{40}$, and $\frac{5x^7}{112}$.
