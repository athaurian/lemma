---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q013"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 13
question_label: "9.8 Exercise 13"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q013.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

13. $f(x) = \sin^3 x$

## Hint

Write $\sin^3 x = \sin x \cdot \sin^2 x$ and multiply the two series.

## Solution

Use $\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots$ and square it,

$$\sin^2 x = \left(x - \frac{x^3}{6} + \cdots\right)^2 = x^2 - \frac{x^4}{3} + \cdots,$$

where the $x^4$ term is $2 \cdot x \cdot \left(-\frac{x^3}{6}\right) = -\frac{x^4}{3}$. Multiplying by $\sin x$ again,

$$
\begin{aligned}
\sin^3 x &= \left(x - \frac{x^3}{6} + \cdots\right)\left(x^2 - \frac{x^4}{3} + \cdots\right) \\
&= x^3 - \frac{x^5}{3} - \frac{x^5}{6} + \cdots \\
&= x^3 - \frac{x^5}{2} + \cdots
\end{aligned}
$$

Hence

$$\sin^3 x = x^3 - \frac{x^5}{2} + \cdots$$
