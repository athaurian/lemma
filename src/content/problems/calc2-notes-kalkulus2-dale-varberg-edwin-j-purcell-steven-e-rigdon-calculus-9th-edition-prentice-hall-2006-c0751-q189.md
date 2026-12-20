---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q189"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Problem Set 15.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps151"
question_number: 25
question_label: "15.1 Exercise 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 788)"
rubric_files: []
has_diagram: false
---

## Problem

Recall that complex numbers have the form $a + bi$, where $a$ and $b$ are real. These numbers behave much like the real numbers, with the proviso that $i^2 = -1$. Show each of the following:
(a) $e^{bi} = \cos b + i\sin b$. Hint: Use the Maclaurin series for $e^u$, $\cos u$, and $\sin u$.
(b) $e^{a+bi} = e^a(\cos b + i\sin b)$
(c) $D_x e^{(a+\beta i)x} = (a + \beta i)e^{(a+\beta i)x}$

## Hint

For (a), expand $e^{bi} = \sum (bi)^n/n!$ and split even and odd powers. For (c), differentiate with respect to $x$.

## Solution

(a) Using the Maclaurin series and $i^{2n} = (-1)^n$, $i^{2n+1} = (-1)^n i$,
$$e^{bi} = \sum_{n=0}^\infty \frac{(bi)^n}{n!} = \sum_{n=0}^\infty \frac{(-1)^n b^{2n}}{(2n)!} + i\sum_{n=0}^\infty \frac{(-1)^n b^{2n+1}}{(2n+1)!} = \cos b + i\sin b.$$

(b) $e^{a+bi} = e^a e^{bi} = e^a(\cos b + i\sin b)$ by the law of exponents and part (a).

(c) Treating $a + \beta i$ as a constant coefficient,
$$D_x e^{(a+\beta i)x} = (a + \beta i)e^{(a+\beta i)x}$$
by the usual derivative of an exponential.
