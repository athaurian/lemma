---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q015"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 15
question_label: "9.8 Exercise 15"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q015.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

15. $f(x) = x \sec(x^2) + \sin x$

## Hint

Use $\sec u = \frac{1}{\cos u}$ with $u = x^2$, keeping only the terms that matter through $x^5$.

## Solution

Since $\cos u = 1 - \frac{u^2}{2} + \cdots$, we have $\sec u = 1 + \frac{u^2}{2} + \cdots$. With $u = x^2$,

$$\sec(x^2) = 1 + \frac{x^4}{2} + \cdots, \qquad x \sec(x^2) = x + \frac{x^5}{2} + \cdots.$$

Adding the series of $\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots$,

$$
\begin{aligned}
x \sec(x^2) + \sin x &= \left(x + \frac{x^5}{2} + \cdots\right) + \left(x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots\right) \\
&= 2x - \frac{x^3}{6} + \left(\frac{1}{2} + \frac{1}{120}\right)x^5 + \cdots \\
&= 2x - \frac{x^3}{6} + \frac{61x^5}{120} + \cdots
\end{aligned}
$$
