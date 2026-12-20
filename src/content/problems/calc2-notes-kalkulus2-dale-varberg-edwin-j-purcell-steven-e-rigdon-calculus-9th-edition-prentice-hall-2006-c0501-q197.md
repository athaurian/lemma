---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q197"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 51
question_label: "Sample Test 51"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q197.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

Use the simplest method you can think of to find the first three nonzero terms of the Maclaurin series for each of the following:
(a) $\frac{1}{1-x^3}$
(b) $\sqrt{1+x^2}$
(c) $e^{-x} - 1 + x$
(d) $x\sec x$
(e) $e^{-x}\sin x$
(f) $\frac{1}{1+\sin x}$

## Hint

Use known series (geometric, binomial, exponential, sine, cosine and secant) and substitute or multiply, keeping only the lowest powers.

## Solution

(a) Geometric series with ratio $x^3$:
$$\frac{1}{1-x^3} = 1 + x^3 + x^6 + \cdots$$

(b) Binomial series with exponent $\frac{1}{2}$ and $u = x^2$:
$$\sqrt{1+x^2} = 1 + \frac{1}{2}x^2 + \frac{\frac{1}{2}\left(-\frac{1}{2}\right)}{2}x^4 + \cdots = 1 + \frac{x^2}{2} - \frac{x^4}{8} + \cdots$$

(c) Use $e^{-x} = 1 - x + \frac{x^2}{2} - \frac{x^3}{6} + \frac{x^4}{24} - \cdots$:
$$e^{-x} - 1 + x = \frac{x^2}{2} - \frac{x^3}{6} + \frac{x^4}{24} - \cdots$$

(d) Use $\sec x = 1 + \frac{x^2}{2} + \frac{5x^4}{24} + \cdots$:
$$x\sec x = x + \frac{x^3}{2} + \frac{5x^5}{24} + \cdots$$

(e) Multiply $e^{-x} = 1 - x + \frac{x^2}{2} - \cdots$ by $\sin x = x - \frac{x^3}{6} + \cdots$:
$$e^{-x}\sin x = \left(1 - x + \frac{x^2}{2} - \cdots\right)\left(x - \frac{x^3}{6} + \cdots\right) = x - x^2 + \frac{x^3}{3} + \cdots$$

(f) Use $\frac{1}{1+u} = 1 - u + u^2 - u^3 + \cdots$ with $u = \sin x = x - \frac{x^3}{6} + \cdots$:
$$\frac{1}{1+\sin x} = 1 - \left(x - \frac{x^3}{6}\right) + x^2 - x^3 + \cdots = 1 - x + x^2 - \frac{5x^3}{6} + \cdots$$
The first three nonzero terms are $1 - x + x^2$.
