---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q009"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 9
question_label: "9.8 Exercise 9"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q009.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

9. $f(x) = \dfrac{1}{1 - x} \cos x$

## Hint

Multiply the geometric series of $\frac{1}{1 - x}$ by the Maclaurin series of $\cos x$.

## Solution

Use

$$\frac{1}{1 - x} = 1 + x + x^2 + x^3 + x^4 + x^5 + \cdots, \qquad \cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots.$$

Multiplying and collecting powers of $x$,

$$
\begin{aligned}
\frac{\cos x}{1 - x} &= \left(1 + x + x^2 + x^3 + x^4 + x^5 + \cdots\right)\left(1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots\right) \\
&= 1 + x + \left(1 - \frac{1}{2}\right)x^2 + \left(1 - \frac{1}{2}\right)x^3 + \left(1 - \frac{1}{2} + \frac{1}{24}\right)x^4 + \left(1 - \frac{1}{2} + \frac{1}{24}\right)x^5 + \cdots \\
&= 1 + x + \frac{x^2}{2} + \frac{x^3}{2} + \frac{13x^4}{24} + \frac{13x^5}{24} + \cdots
\end{aligned}
$$

For instance, the $x^4$ coefficient collects $1$ from $x^4 \cdot 1$, $-\frac{1}{2}$ from $x^2 \cdot \left(-\frac{x^2}{2}\right)$, and $\frac{1}{24}$ from $1 \cdot \frac{x^4}{24}$.
