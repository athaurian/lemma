---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q036"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 36
question_label: "9.8 Exercise 36"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q036.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

36. Use the method of Problem 34 to find the terms through $x^4$ in the series for $\operatorname{sech} x$.

## Hint

Write $\operatorname{sech} x \cdot \cosh x = 1$ with $\operatorname{sech} x = d_0 + d_2 x^2 + d_4 x^4 + \cdots$ and equate coefficients.

## Solution

Since $\operatorname{sech} x = \frac{1}{\cosh x}$, we have $\operatorname{sech} x \cdot \cosh x = 1$. The function $\operatorname{sech} x$ is even, so write

$$\operatorname{sech} x = d_0 + d_2 x^2 + d_4 x^4 + \cdots, \qquad \cosh x = 1 + \frac{x^2}{2} + \frac{x^4}{24} + \cdots.$$

Multiplying,

$$\left(d_0 + d_2 x^2 + d_4 x^4 + \cdots\right)\left(1 + \frac{x^2}{2} + \frac{x^4}{24} + \cdots\right) = d_0 + \left(d_2 + \frac{d_0}{2}\right)x^2 + \left(d_4 + \frac{d_2}{2} + \frac{d_0}{24}\right)x^4 + \cdots$$

Equating coefficients with $1 + 0x^2 + 0x^4 + \cdots$:

$$d_0 = 1, \quad d_2 + \frac{d_0}{2} = 0, \quad d_4 + \frac{d_2}{2} + \frac{d_0}{24} = 0.$$

Hence

$$d_0 = 1, \quad d_2 = -\frac{1}{2}, \quad d_4 = \frac{1}{4} - \frac{1}{24} = \frac{5}{24}.$$

Therefore

$$\operatorname{sech} x = 1 - \frac{x^2}{2} + \frac{5x^4}{24} + \cdots$$
