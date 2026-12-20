---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q497"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 32
question_label: "9.7 Exercise 32"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 497)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $y = y(x) = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots$. Show that $y$ satisfies the differential equation $y'' + y = 0$ with the conditions $y(0) = 0$ and $y'(0) = 1$. From this, guess a simple formula for $y$.

## Hint

Differentiate the series twice and compare with the original.

## Solution

Differentiate term by term:
$$y' = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \cdots, \qquad y'' = -x + \frac{x^3}{3!} - \frac{x^5}{5!} + \cdots$$
Comparing, $y'' = -y$, that is $y'' + y = 0$. Also $y(0) = 0$ and $y'(0) = 1$.

The series is exactly the Maclaurin series of $\sin x$, so the solution is $\boxed{y = \sin x}$.
