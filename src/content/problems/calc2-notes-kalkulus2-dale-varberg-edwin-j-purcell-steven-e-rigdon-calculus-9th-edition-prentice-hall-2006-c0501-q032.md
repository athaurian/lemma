---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q032"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 32
question_label: "9.8 Exercise 32"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q032.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

32. Let $f(x) = (1 + x)^{1/2} + (1 - x)^{1/2}$. Find the Maclaurin series for $f$ and use it to find $f^{(4)}(0)$ and $f^{(5)}(0)$.

## Hint

Expand both square roots with the binomial series and add them. The coefficient of $x^n$ in the result equals $f^{(n)}(0)/n!$.

## Solution

The binomial series with $p = \frac{1}{2}$ gives

$$(1 + x)^{1/2} = 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} - \frac{5x^4}{128} + \frac{7x^5}{256} - \frac{21x^6}{1024} + \cdots$$

and, replacing $x$ by $-x$,

$$(1 - x)^{1/2} = 1 - \frac{x}{2} - \frac{x^2}{8} - \frac{x^3}{16} - \frac{5x^4}{128} - \frac{7x^5}{256} - \frac{21x^6}{1024} - \cdots.$$

Adding, the odd powers cancel and

$$f(x) = 2 - \frac{x^2}{4} - \frac{5x^4}{64} - \frac{21x^6}{512} - \cdots.$$

Since $f(x) = \sum \frac{f^{(n)}(0)}{n!} x^n$, the coefficient of $x^4$ is $\frac{f^{(4)}(0)}{4!} = -\frac{5}{64}$, so

$$f^{(4)}(0) = 24 \cdot \left(-\frac{5}{64}\right) = -\frac{15}{8}.$$

The series has no $x^5$ term, so $f^{(5)}(0) = 0$. This also follows from $f$ being even, since then every odd-order derivative vanishes at $0$.
