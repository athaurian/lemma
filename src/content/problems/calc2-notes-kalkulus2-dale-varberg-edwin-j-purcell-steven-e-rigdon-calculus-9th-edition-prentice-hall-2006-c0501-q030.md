---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q030"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 30
question_label: "9.8 Exercise 30"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q030.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

30. Calculate, accurate to five decimal places,

$$\int_0^{0.5} \sin\sqrt{x} \, dx$$

## Hint

Expand $\sin\sqrt{x}$ as a series in powers of $\sqrt{x}$, integrate term by term, and bound the error with the alternating series test.

## Solution

With $u = \sqrt{x}$,

$$\sin\sqrt{x} = \sqrt{x} - \frac{x^{3/2}}{6} + \frac{x^{5/2}}{120} - \frac{x^{7/2}}{5040} + \cdots.$$

Integrating term by term on $\left[0, \frac{1}{2}\right]$,

$$
\begin{aligned}
\int_0^{0.5} \sin\sqrt{x} \, dx &= \left[\frac{2}{3}x^{3/2} - \frac{x^{5/2}}{15} + \frac{x^{7/2}}{420} - \frac{x^{9/2}}{22680} + \cdots\right]_0^{1/2} \\
&= \frac{2}{3}\left(\frac{1}{2}\right)^{3/2} - \frac{1}{15}\left(\frac{1}{2}\right)^{5/2} + \frac{1}{420}\left(\frac{1}{2}\right)^{7/2} - \frac{1}{22680}\left(\frac{1}{2}\right)^{9/2} + \cdots
\end{aligned}
$$

Numerically,

$$\frac{1}{3\sqrt{2}} - \frac{1}{60\sqrt{2}} + \frac{1}{1680\sqrt{2}} - \cdots = 0.23570226 - 0.01178511 + 0.00021047 - 0.00000195 + \cdots$$

which gives $0.22412567$. The series is alternating with decreasing terms, so the error is below the next term, which is about $1.1 \times 10^{-8}$. Therefore

$$\int_0^{0.5} \sin\sqrt{x} \, dx \approx 0.22413$$

to five decimal places.
