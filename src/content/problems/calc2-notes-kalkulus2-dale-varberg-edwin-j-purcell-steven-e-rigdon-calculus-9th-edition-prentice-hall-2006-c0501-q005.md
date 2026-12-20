---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q005"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 5
question_label: "9.8 Exercise 5"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q005.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

5. $f(x) = (\cos x) \ln(1 + x)$

## Hint

Multiply the Maclaurin series of $\cos x$ and $\ln(1 + x)$ and keep the terms up to $x^5$.

## Solution

Use

$$\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots, \qquad \ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \frac{x^5}{5} - \cdots.$$

Multiplying and collecting powers of $x$,

$$
\begin{aligned}
(\cos x) \ln(1 + x) &= \left(1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots\right)\left(x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \frac{x^5}{5} - \cdots\right) \\
&= x - \frac{x^2}{2} + \left(\frac{1}{3} - \frac{1}{2}\right)x^3 + \left(-\frac{1}{4} + \frac{1}{4}\right)x^4 + \left(\frac{1}{5} - \frac{1}{6} + \frac{1}{24}\right)x^5 + \cdots \\
&= x - \frac{x^2}{2} - \frac{x^3}{6} + \frac{3x^5}{40} + \cdots
\end{aligned}
$$

The $x^5$ coefficient is $\frac{1}{5} - \frac{1}{6} + \frac{1}{24} = \frac{24 - 20 + 5}{120} = \frac{3}{40}$, and the $x^4$ coefficient vanishes because $-\frac{1}{4} + \frac{1}{4} = 0$. Hence

$$(\cos x) \ln(1 + x) = x - \frac{x^2}{2} - \frac{x^3}{6} + \frac{3x^5}{40} + \cdots$$
