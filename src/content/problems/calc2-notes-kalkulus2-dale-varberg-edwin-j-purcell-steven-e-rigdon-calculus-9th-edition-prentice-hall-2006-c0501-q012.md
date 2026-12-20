---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q012"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 12
question_label: "9.8 Exercise 12"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q012.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

12. $f(x) = \dfrac{1}{1 - \sin x}$

## Hint

Write $\frac{1}{1 - \sin x} = 1 + u + u^2 + \cdots$ with $u = \sin x$ and keep terms through $x^5$.

## Solution

With $u = \sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots$, the geometric series gives

$$\frac{1}{1 - \sin x} = 1 + u + u^2 + u^3 + u^4 + u^5 + \cdots.$$

Through $x^5$,

$$u = x - \frac{x^3}{6} + \frac{x^5}{120}, \qquad u^2 = x^2 - \frac{x^4}{3} + \cdots, \qquad u^3 = x^3 - \frac{x^5}{2} + \cdots, \qquad u^4 = x^4 + \cdots, \qquad u^5 = x^5 + \cdots.$$

Adding these pieces,

$$
\begin{aligned}
\frac{1}{1 - \sin x} &= 1 + x + x^2 + \left(1 - \frac{1}{6}\right)x^3 + \left(1 - \frac{1}{3}\right)x^4 + \left(\frac{1}{120} - \frac{1}{2} + 1\right)x^5 + \cdots \\
&= 1 + x + x^2 + \frac{5x^3}{6} + \frac{2x^4}{3} + \frac{61x^5}{120} + \cdots
\end{aligned}
$$

For example, the $x^5$ coefficient is $\frac{1}{120} - \frac{1}{2} + 1 = \frac{1 - 60 + 120}{120} = \frac{61}{120}$.
