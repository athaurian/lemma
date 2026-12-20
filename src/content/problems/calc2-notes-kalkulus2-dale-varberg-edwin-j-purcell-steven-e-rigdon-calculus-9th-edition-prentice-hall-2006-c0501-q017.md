---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q017"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 17
question_label: "9.8 Exercise 17"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q017.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 504)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-18, find the terms through $x^5$ in the Maclaurin series for $f(x)$. Hint: It may be easiest to use known Maclaurin series and then perform multiplications, divisions, and so on. For example, $\tan x = (\sin x)/(\cos x)$.

17. $f(x) = (1 + x)^{3/2}$

## Hint

Apply the binomial series with $p = \frac{3}{2}$.

## Solution

The binomial series is

$$(1 + x)^p = 1 + p x + \frac{p(p - 1)}{2!} x^2 + \frac{p(p - 1)(p - 2)}{3!} x^3 + \cdots.$$

With $p = \frac{3}{2}$ the coefficients are

$$p = \frac{3}{2}, \qquad \frac{p(p - 1)}{2} = \frac{\frac{3}{2} \cdot \frac{1}{2}}{2} = \frac{3}{8}, \qquad \frac{p(p - 1)(p - 2)}{6} = \frac{\frac{3}{2} \cdot \frac{1}{2} \cdot \left(-\frac{1}{2}\right)}{6} = -\frac{1}{16},$$

$$\frac{p(p - 1)(p - 2)(p - 3)}{24} = \frac{\frac{3}{2} \cdot \frac{1}{2} \cdot \left(-\frac{1}{2}\right) \cdot \left(-\frac{3}{2}\right)}{24} = \frac{3}{128}, \qquad \frac{3}{128} \cdot \frac{-\frac{5}{2}}{5} = -\frac{3}{256}.$$

Therefore

$$(1 + x)^{3/2} = 1 + \frac{3x}{2} + \frac{3x^2}{8} - \frac{x^3}{16} + \frac{3x^4}{128} - \frac{3x^5}{256} + \cdots$$
