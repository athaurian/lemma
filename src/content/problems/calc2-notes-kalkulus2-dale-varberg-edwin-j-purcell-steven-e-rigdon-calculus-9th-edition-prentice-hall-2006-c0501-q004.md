---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q004"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 4
question_label: "9.8 Exercise 4"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q004.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

4. $f(x) = e^{-x} \cos x$

## Hint

Multiply the Maclaurin series of $e^{-x}$ and $\cos x$ and keep the terms up to $x^5$.

## Solution

Use

$$e^{-x} = 1 - x + \frac{x^2}{2} - \frac{x^3}{6} + \frac{x^4}{24} - \frac{x^5}{120} + \cdots, \qquad \cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots.$$

Multiplying and collecting powers of $x$,

$$
\begin{aligned}
e^{-x} \cos x &= \left(1 - x + \frac{x^2}{2} - \frac{x^3}{6} + \frac{x^4}{24} - \frac{x^5}{120} + \cdots\right)\left(1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots\right) \\
&= 1 - x + \left(\frac{1}{2} - \frac{1}{2}\right)x^2 + \left(-\frac{1}{6} + \frac{1}{2}\right)x^3 + \left(\frac{1}{24} - \frac{1}{4} + \frac{1}{24}\right)x^4 \\
&\quad + \left(-\frac{1}{120} + \frac{1}{12} - \frac{1}{24}\right)x^5 + \cdots \\
&= 1 - x + \frac{x^3}{3} - \frac{x^4}{6} + \frac{x^5}{30} + \cdots
\end{aligned}
$$

The $x^4$ coefficient is $\frac{1}{24} - \frac{1}{4} + \frac{1}{24} = -\frac{1}{6}$, and the $x^5$ coefficient is $-\frac{1}{120} + \frac{1}{12} - \frac{1}{24} = \frac{-1 + 10 - 5}{120} = \frac{1}{30}$. Hence

$$e^{-x} \cos x = 1 - x + \frac{x^3}{3} - \frac{x^4}{6} + \frac{x^5}{30} + \cdots$$
