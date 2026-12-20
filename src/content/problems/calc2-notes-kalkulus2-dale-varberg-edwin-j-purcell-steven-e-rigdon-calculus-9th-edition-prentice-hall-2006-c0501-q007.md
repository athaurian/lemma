---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q007"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 7
question_label: "9.8 Exercise 7"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q007.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

7. $f(x) = e^x + x + \sin x$

## Hint

Add the Maclaurin series of $e^x$, of $x$, and of $\sin x$ term by term.

## Solution

Use

$$e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24} + \frac{x^5}{120} + \cdots, \qquad \sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots.$$

Adding the three series,

$$
\begin{aligned}
e^x + x + \sin x &= \left(1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24} + \frac{x^5}{120} + \cdots\right) + x + \left(x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots\right) \\
&= 1 + 3x + \frac{x^2}{2} + \left(\frac{1}{6} - \frac{1}{6}\right)x^3 + \frac{x^4}{24} + \left(\frac{1}{120} + \frac{1}{120}\right)x^5 + \cdots \\
&= 1 + 3x + \frac{x^2}{2} + \frac{x^4}{24} + \frac{x^5}{60} + \cdots
\end{aligned}
$$

The $x^3$ terms cancel, so the coefficient of $x^3$ is zero.
