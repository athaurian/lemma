---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q033"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 33
question_label: "9.8 Exercise 33"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q033.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

33. In each case, find the Maclaurin series for $f(x)$ by use of known series and then use it to calculate $f^{(4)}(0)$.

(a) $f(x) = e^{x + x^2}$

(b) $f(x) = e^{\sin x}$

(c) $f(x) = \int_0^x \frac{e^{t^2} - 1}{t^2} \, dt$

(d) $f(x) = e^{\cos x} = e \cdot e^{\cos x - 1}$

(e) $f(x) = \ln(\cos^2 x)$

## Hint

In each part the coefficient of $x^4$ in the Maclaurin series is $f^{(4)}(0)/4!$, so multiply it by $24$.

## Solution

(a) Since $e^{x + x^2} = e^x \cdot e^{x^2}$,

$$e^{x + x^2} = \left(1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24} + \cdots\right)\left(1 + x^2 + \frac{x^4}{2} + \cdots\right) = 1 + x + \frac{3x^2}{2} + \frac{7x^3}{6} + \frac{25x^4}{24} + \cdots,$$

because the $x^4$ coefficient is $\frac{1}{24} + \frac{1}{2} + \frac{1}{2} = \frac{25}{24}$. Hence $f^{(4)}(0) = 24 \cdot \frac{25}{24} = 25$.

(b) With $u = \sin x = x - \frac{x^3}{6} + \cdots$ and $e^u = 1 + u + \frac{u^2}{2} + \frac{u^3}{6} + \frac{u^4}{24} + \cdots$,

$$e^{\sin x} = 1 + \left(x - \frac{x^3}{6}\right) + \frac{1}{2}\left(x^2 - \frac{x^4}{3}\right) + \frac{x^3}{6} + \frac{x^4}{24} + \cdots = 1 + x + \frac{x^2}{2} - \frac{x^4}{8} + \cdots,$$

so $f^{(4)}(0) = 24 \cdot \left(-\frac{1}{8}\right) = -3$.

(c) Since $e^{t^2} - 1 = t^2 + \frac{t^4}{2} + \frac{t^6}{6} + \cdots$,

$$\frac{e^{t^2} - 1}{t^2} = 1 + \frac{t^2}{2} + \frac{t^4}{6} + \cdots, \qquad f(x) = \int_0^x \left(1 + \frac{t^2}{2} + \frac{t^4}{6} + \cdots\right) dt = x + \frac{x^3}{6} + \frac{x^5}{30} + \cdots.$$

There is no $x^4$ term, so $f^{(4)}(0) = 0$.

(d) Since $\cos x - 1 = -\frac{x^2}{2} + \frac{x^4}{24} - \cdots$ and $e^u = 1 + u + \frac{u^2}{2} + \cdots$,

$$e^{\cos x - 1} = 1 + \left(-\frac{x^2}{2} + \frac{x^4}{24}\right) + \frac{1}{2} \cdot \frac{x^4}{4} + \cdots = 1 - \frac{x^2}{2} + \frac{x^4}{6} + \cdots,$$

so $f(x) = e\left(1 - \frac{x^2}{2} + \frac{x^4}{6} + \cdots\right)$ and $f^{(4)}(0) = 24 \cdot \frac{e}{6} = 4e$.

(e) Since $\ln(\cos^2 x) = 2\ln(\cos x)$ and $\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots$, write $u = -\frac{x^2}{2} + \frac{x^4}{24} - \cdots$ and use $\ln(1 + u) = u - \frac{u^2}{2} + \cdots$:

$$\ln(\cos x) = \left(-\frac{x^2}{2} + \frac{x^4}{24}\right) - \frac{1}{2} \cdot \frac{x^4}{4} + \cdots = -\frac{x^2}{2} - \frac{x^4}{12} + \cdots.$$

Therefore $f(x) = -x^2 - \frac{x^4}{6} + \cdots$ and $f^{(4)}(0) = 24 \cdot \left(-\frac{1}{6}\right) = -4$.
