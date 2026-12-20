---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q035"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 35
question_label: "9.8 Exercise 35"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q035.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

35. Use the method of Problem 34 to find the terms through $x^5$ in the Maclaurin series for $\tanh x$.

## Hint

Write $\tanh x \cdot \cosh x = \sinh x$ with $\tanh x = c_1 x + c_3 x^3 + c_5 x^5 + \cdots$ and equate coefficients.

## Solution

Since $\tanh x = \frac{\sinh x}{\cosh x}$, we have $\tanh x \cdot \cosh x = \sinh x$. The function $\tanh x$ is odd, so write

$$\tanh x = c_1 x + c_3 x^3 + c_5 x^5 + \cdots, \qquad \cosh x = 1 + \frac{x^2}{2} + \frac{x^4}{24} + \cdots, \qquad \sinh x = x + \frac{x^3}{6} + \frac{x^5}{120} + \cdots.$$

Multiplying,

$$\left(c_1 x + c_3 x^3 + c_5 x^5 + \cdots\right)\left(1 + \frac{x^2}{2} + \frac{x^4}{24} + \cdots\right) = c_1 x + \left(c_3 + \frac{c_1}{2}\right)x^3 + \left(c_5 + \frac{c_3}{2} + \frac{c_1}{24}\right)x^5 + \cdots$$

Equating coefficients with $x + \frac{x^3}{6} + \frac{x^5}{120} + \cdots$:

$$c_1 = 1, \quad c_3 + \frac{c_1}{2} = \frac{1}{6}, \quad c_5 + \frac{c_3}{2} + \frac{c_1}{24} = \frac{1}{120}.$$

Hence

$$c_1 = 1, \quad c_3 = \frac{1}{6} - \frac{1}{2} = -\frac{1}{3}, \quad c_5 = \frac{1}{120} - \frac{c_3}{2} - \frac{1}{24} = \frac{1}{120} + \frac{1}{6} - \frac{1}{24} = \frac{2}{15}.$$

Therefore

$$\tanh x = x - \frac{x^3}{3} + \frac{2x^5}{15} + \cdots$$
