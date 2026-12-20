---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q619"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 57
question_label: "7.7 Sample Test Problem 57"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q619.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A rod has density $\delta(x) = \dfrac{1}{1+x^3}$. Use Newton's method to find the value of $c$ so that the mass of the rod from 0 to $c$ is 0.5.

## Hint

Write $F(c) = \int_0^c\frac{dx}{1+x^3}-0.5$ and iterate $c_{n+1} = c_n-F(c_n)/F'(c_n)$ with $F'(c) = 1/(1+c^3)$.

## Solution

We need $F(c) = \int_0^c\frac{dx}{1+x^3}-0.5 = 0$, where

$$\int\frac{dx}{1+x^3} = \frac13\ln(x+1)-\frac16\ln(x^2-x+1)+\frac{1}{\sqrt3}\arctan\frac{2x-1}{\sqrt3}.$$

Since $F'(c) = \frac{1}{1+c^3}$, Newton's method is

$$c_{n+1} = c_n - (1+c_n^3)\left[\int_0^{c_n}\frac{dx}{1+x^3}-0.5\right].$$

Starting from $c_0 = 0.5$, the iterates converge to

$$\boxed{c \approx 0.516515}$$
