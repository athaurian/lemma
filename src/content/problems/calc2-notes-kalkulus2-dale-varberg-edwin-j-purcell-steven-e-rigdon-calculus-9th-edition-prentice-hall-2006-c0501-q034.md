---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q034"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 34
question_label: "9.8 Exercise 34"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q034.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

34. One can sometimes find a Maclaurin series by the method of equating coefficients. For example, let

$$\tan x = \frac{\sin x}{\cos x} = a_0 + a_1 x + a_2 x^2 + \cdots.$$

Then multiply by $\cos x$ and replace $\sin x$ and $\cos x$ by their series to obtain

$$
\begin{aligned}
x - \frac{x^3}{6} + \cdots &= \left(a_0 + a_1 x + a_2 x^2 + \cdots\right)\left(1 - \frac{x^2}{2} + \cdots\right) \\
&= a_0 + a_1 x + \left(a_2 - \frac{a_0}{2}\right)x^2 + \left(a_3 - \frac{a_1}{2}\right)x^3 + \cdots
\end{aligned}
$$

Thus,

$$a_0 = 0, \quad a_1 = 1, \quad a_2 - \frac{a_0}{2} = 0, \quad a_3 - \frac{a_1}{2} = -\frac{1}{6}, \ldots$$

so

$$a_0 = 0, \quad a_1 = 1, \quad a_2 = 0, \quad a_3 = \frac{1}{3}, \ldots$$

and therefore

$$\tan x = 0 + x + 0 + \frac{1}{3}x^3 + \cdots,$$

which agrees with Problem 1. Use this method to find the terms through $x^5$ in the series for $\sec x$.

## Hint

Write $\sec x \cdot \cos x = 1$ with $\sec x = b_0 + b_1 x + b_2 x^2 + b_3 x^3 + b_4 x^4 + b_5 x^5 + \cdots$ and equate coefficients.

## Solution

Since $\sec x = \frac{1}{\cos x}$, we have $\sec x \cdot \cos x = 1$. Write

$$\sec x = b_0 + b_1 x + b_2 x^2 + b_3 x^3 + b_4 x^4 + b_5 x^5 + \cdots, \qquad \cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots.$$

Multiplying,

$$
\begin{aligned}
1 &= \left(b_0 + b_1 x + b_2 x^2 + b_3 x^3 + b_4 x^4 + b_5 x^5 + \cdots\right)\left(1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots\right) \\
&= b_0 + b_1 x + \left(b_2 - \frac{b_0}{2}\right)x^2 + \left(b_3 - \frac{b_1}{2}\right)x^3 + \left(b_4 - \frac{b_2}{2} + \frac{b_0}{24}\right)x^4 + \left(b_5 - \frac{b_3}{2} + \frac{b_1}{24}\right)x^5 + \cdots
\end{aligned}
$$

Equating coefficients with the series $1 + 0x + 0x^2 + \cdots$:

$$b_0 = 1, \quad b_1 = 0, \quad b_2 - \frac{b_0}{2} = 0, \quad b_3 - \frac{b_1}{2} = 0, \quad b_4 - \frac{b_2}{2} + \frac{b_0}{24} = 0, \quad b_5 - \frac{b_3}{2} + \frac{b_1}{24} = 0.$$

Solving in order gives

$$b_0 = 1, \quad b_1 = 0, \quad b_2 = \frac{1}{2}, \quad b_3 = 0, \quad b_4 = \frac{1}{4} - \frac{1}{24} = \frac{5}{24}, \quad b_5 = 0.$$

Therefore

$$\sec x = 1 + \frac{x^2}{2} + \frac{5x^4}{24} + \cdots$$
