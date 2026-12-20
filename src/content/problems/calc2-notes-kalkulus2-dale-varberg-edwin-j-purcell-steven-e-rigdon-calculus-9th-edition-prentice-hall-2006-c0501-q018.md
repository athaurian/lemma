---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q018"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 18
question_label: "9.8 Exercise 18"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q018.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

18. $f(x) = (1 - x^2)^{2/3}$

## Hint

Apply the binomial series with $p = \frac{2}{3}$ and substitute $-x^2$ for $x$.

## Solution

The binomial series with $p = \frac{2}{3}$ is

$$(1 + u)^{2/3} = 1 + \frac{2u}{3} + \frac{\frac{2}{3} \cdot \left(-\frac{1}{3}\right)}{2} u^2 + \cdots = 1 + \frac{2u}{3} - \frac{u^2}{9} + \cdots.$$

Substituting $u = -x^2$,

$$(1 - x^2)^{2/3} = 1 + \frac{2}{3}\left(-x^2\right) - \frac{1}{9}\left(-x^2\right)^2 + \cdots = 1 - \frac{2x^2}{3} - \frac{x^4}{9} + \cdots.$$

The next term is $\frac{\frac{2}{3} \cdot \left(-\frac{1}{3}\right) \cdot \left(-\frac{4}{3}\right)}{6}\left(-x^2\right)^3 = -\frac{4x^6}{81}$, which is beyond $x^5$. Hence

$$(1 - x^2)^{2/3} = 1 - \frac{2x^2}{3} - \frac{x^4}{9} + \cdots$$
