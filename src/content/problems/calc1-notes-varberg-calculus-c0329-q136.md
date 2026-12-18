---
id: "calc1-notes-varberg-calculus-c0329-q136"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 4
question_label: "6.5 Exercise 4"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q136.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

It requires $0.05$ joule (newton-meter) of work to stretch a spring from a length of $8$ centimeters to $9$ centimeters and another $0.10$ joule to stretch it from $9$ centimeters to $10$ centimeters. Determine the spring constant and find the natural length of the spring.

## Hint

With natural length $L$ meters, $W = \frac{k}{2}\left[(b-L)^2 - (a-L)^2\right]$; write two equations and subtract.

## Solution

Let $L$ be the natural length in meters and $k$ the spring constant. For a stretch from $a$ to $b$ (both beyond $L$),
$$W = \int_a^b k(x - L)\,dx = \frac{k}{2}\left[(b-L)^2 - (a-L)^2\right] = \frac{k}{2}(b-a)(a+b-2L).$$
With $a = 0.08$, $b = 0.09$, $W = 0.05$:
$$0.05 = \frac{k}{2}(0.01)(0.17 - 2L) \quad\Longrightarrow\quad k(0.17 - 2L) = 10.$$
With $a = 0.09$, $b = 0.10$, $W = 0.10$:
$$0.10 = \frac{k}{2}(0.01)(0.19 - 2L) \quad\Longrightarrow\quad k(0.19 - 2L) = 20.$$
Subtracting: $k(0.02) = 10$, so $k = \boxed{500}$ N/m. Then $0.17 - 2L = 10/500 = 0.02$, so $2L = 0.15$ and $L = 0.075$ m $= \boxed{7.5}$ cm.
