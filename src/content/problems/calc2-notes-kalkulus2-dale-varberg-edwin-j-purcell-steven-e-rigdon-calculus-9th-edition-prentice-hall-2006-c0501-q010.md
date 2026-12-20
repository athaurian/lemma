---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q010"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 10
question_label: "9.8 Exercise 10"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q010.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

10. $f(x) = \dfrac{1}{1 + x} \ln\left(\dfrac{1}{1 + x}\right) = \dfrac{-\ln(1 + x)}{1 + x}$

## Hint

Multiply the Maclaurin series of $-\ln(1 + x)$ by the geometric series of $\frac{1}{1 + x}$.

## Solution

Since $\ln\left(\frac{1}{1 + x}\right) = -\ln(1 + x)$,

$$f(x) = \left(1 - x + x^2 - x^3 + x^4 - x^5 + \cdots\right)\left(-x + \frac{x^2}{2} - \frac{x^3}{3} + \frac{x^4}{4} - \frac{x^5}{5} + \cdots\right).$$

Collecting powers of $x$,

$$
\begin{aligned}
f(x) &= -x + \left(\frac{1}{2} + 1\right)x^2 + \left(-\frac{1}{3} - \frac{1}{2} - 1\right)x^3 + \left(\frac{1}{4} + \frac{1}{3} + \frac{1}{2} + 1\right)x^4 \\
&\quad + \left(-\frac{1}{5} - \frac{1}{4} - \frac{1}{3} - \frac{1}{2} - 1\right)x^5 + \cdots \\
&= -x + \frac{3x^2}{2} - \frac{11x^3}{6} + \frac{25x^4}{12} - \frac{137x^5}{60} + \cdots
\end{aligned}
$$

For example, the $x^5$ coefficient is $-\left(\frac{1}{5} + \frac{1}{4} + \frac{1}{3} + \frac{1}{2} + 1\right) = -\frac{12 + 15 + 20 + 30 + 60}{60} = -\frac{137}{60}$.
