---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q346"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 46
question_label: "7.5 Exercise 46"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Explain what happens to the solution of the logistic differential equation if the initial population size is *larger* than the maximum capacity.

## Hint

Look at the sign of $y' = ky(L-y)$ when $y > L$, and remember that solutions cannot cross $y = L$.

## Solution

The logistic equation $y' = ky(L-y)$ has the constant solution $y \equiv L$ (the carrying capacity). If $y_0 > L$, then $y > L > 0$, so $L-y < 0$ and

$$y' = ky(L-y) < 0.$$

By uniqueness of solutions the graph cannot cross the line $y=L$ (otherwise two solutions would meet), so $y(t)$ decreases while staying above $L$, and

$$\lim_{t\to\infty} y(t) = L.$$

The explicit formula $y = \frac{L}{1+\frac{L-y_0}{y_0}e^{-kLt}}$ shows the same thing: for $y_0 > L$ the coefficient $\frac{L-y_0}{y_0}$ is negative, so the denominator approaches $1$ from below and $y$ approaches $L$ from above.

$$\boxed{y(t) > L, \; y'(t) < 0, \; \lim_{t\to\infty} y(t) = L}$$
