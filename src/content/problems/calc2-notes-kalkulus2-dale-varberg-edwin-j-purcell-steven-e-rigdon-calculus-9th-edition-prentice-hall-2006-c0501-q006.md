---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q006"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 6
question_label: "9.8 Exercise 6"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q006.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

6. $f(x) = (\sin x) \sqrt{1 + x}$

## Hint

Multiply the Maclaurin series of $\sin x$ by the binomial series of $\sqrt{1 + x}$ and keep the terms up to $x^5$.

## Solution

Use

$$\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots$$

and the binomial series

$$\sqrt{1 + x} = 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} - \frac{5x^4}{128} + \frac{7x^5}{256} - \cdots.$$

Multiplying and collecting powers of $x$,

$$
\begin{aligned}
(\sin x)\sqrt{1 + x} &= \left(x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots\right)\left(1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} - \frac{5x^4}{128} + \frac{7x^5}{256} - \cdots\right) \\
&= x + \frac{x^2}{2} + \left(-\frac{1}{8} - \frac{1}{6}\right)x^3 + \left(\frac{1}{16} - \frac{1}{12}\right)x^4 + \left(-\frac{5}{128} + \frac{1}{48} + \frac{1}{120}\right)x^5 + \cdots \\
&= x + \frac{x^2}{2} - \frac{7x^3}{24} - \frac{x^4}{48} - \frac{19x^5}{1920} + \cdots
\end{aligned}
$$

The $x^5$ coefficient is $-\frac{5}{128} + \frac{1}{48} + \frac{1}{120} = \frac{-75 + 40 + 16}{1920} = -\frac{19}{1920}$. Hence

$$(\sin x)\sqrt{1 + x} = x + \frac{x^2}{2} - \frac{7x^3}{24} - \frac{x^4}{48} - \frac{19x^5}{1920} + \cdots$$
