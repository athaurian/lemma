---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q001"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 1
question_label: "9.8 Exercise 1"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q001.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

1. $f(x) = \tan x$

## Hint

Divide the Maclaurin series of $\sin x$ by the Maclaurin series of $\cos x$, matching coefficients up to $x^5$.

## Solution

Write $\tan x = \dfrac{\sin x}{\cos x}$ and use

$$\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots, \qquad \cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots.$$

Since $\tan x$ is odd, let $\tan x = x + b x^3 + c x^5 + \cdots$. Multiplying by $\cos x$,

$$\left(x + b x^3 + c x^5\right)\left(1 - \frac{x^2}{2} + \frac{x^4}{24}\right) = x - \frac{x^3}{6} + \frac{x^5}{120}.$$

The coefficient of $x^3$ gives $b - \frac{1}{2} = -\frac{1}{6}$, so $b = \frac{1}{3}$. The coefficient of $x^5$ gives $c - \frac{b}{2} + \frac{1}{24} = \frac{1}{120}$, so

$$c = \frac{1}{120} - \frac{1}{24} + \frac{1}{6} = \frac{1 - 5 + 20}{120} = \frac{2}{15}.$$

Therefore

$$\tan x = x + \frac{x^3}{3} + \frac{2x^5}{15} + \cdots$$
