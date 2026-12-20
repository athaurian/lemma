---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q037"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 84
question_label: "7.2 Exercise 84"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 402)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Derive the formula

$$\int_0^x \left(\int_0^t f(z)\,dz\right)dt = \int_0^x f(t)(x-t)\,dt$$

using integration by parts.

## Hint

Let $F(t) = \int_0^t f(z)dz$ and integrate $\int_0^x F(t)dt$ by parts with $dv = dt$ and $v = t - x$.

## Solution

Let $F(t) = \int_0^t f(z)dz$, so $F'(t) = f(t)$ and $F(0) = 0$. The left-hand side is $\int_0^x F(t)\,dt$. Integrate by parts with $u = F(t)$ and $dv = dt$, choosing $v = t - x$:

$$\int_0^x F(t)\,dt = \left[F(t)(t-x)\right]_0^x - \int_0^x f(t)(t-x)\,dt.$$

The boundary term is $F(x)\cdot 0 - F(0)\cdot(-x) = 0$, so

$$\int_0^x \left(\int_0^t f(z)\,dz\right)dt = -\int_0^x f(t)(t-x)\,dt = \boxed{\int_0^x f(t)(x-t)\,dt}.$$

