---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q016"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 16
question_label: "9.8 Exercise 16"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q016.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

16. $f(x) = \dfrac{\cos x}{\sqrt{1 + x}}$

## Hint

Multiply the Maclaurin series of $\cos x$ by the binomial series of $(1 + x)^{-1/2}$.

## Solution

Use

$$\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots, \qquad (1 + x)^{-1/2} = 1 - \frac{x}{2} + \frac{3x^2}{8} - \frac{5x^3}{16} + \frac{35x^4}{128} - \frac{63x^5}{256} + \cdots,$$

where the second series comes from the binomial series with $p = -\frac{1}{2}$. Multiplying,

$$
\begin{aligned}
\frac{\cos x}{\sqrt{1 + x}} &= \left(1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots\right)\left(1 - \frac{x}{2} + \frac{3x^2}{8} - \frac{5x^3}{16} + \frac{35x^4}{128} - \frac{63x^5}{256} + \cdots\right) \\
&= 1 - \frac{x}{2} + \left(\frac{3}{8} - \frac{1}{2}\right)x^2 + \left(-\frac{5}{16} + \frac{1}{4}\right)x^3 + \left(\frac{35}{128} - \frac{3}{16} + \frac{1}{24}\right)x^4 \\
&\quad + \left(-\frac{63}{256} + \frac{5}{32} - \frac{1}{48}\right)x^5 + \cdots \\
&= 1 - \frac{x}{2} - \frac{x^2}{8} - \frac{x^3}{16} + \frac{49x^4}{384} - \frac{85x^5}{768} + \cdots
\end{aligned}
$$

For example, the $x^4$ coefficient is $\frac{35}{128} - \frac{3}{16} + \frac{1}{24} = \frac{105 - 72 + 16}{384} = \frac{49}{384}$, and the $x^5$ coefficient is $-\frac{63}{256} + \frac{5}{32} - \frac{1}{48} = \frac{-189 + 120 - 16}{768} = -\frac{85}{768}$.
