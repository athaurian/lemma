---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q183"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 17
question_label: "4.6 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f(x) = ax^2 + bx + c$. Show that
$$\int_{m-h}^{m+h} f(x)\,dx \quad \text{and} \quad \frac{h}{3}[f(m-h) + 4f(m) + f(m+h)]$$
both have the value $(h/3)[a(6m^2 + 2h^2) + b(6m) + 6c]$. This establishes the area formula on which the Parabolic Rule is based.

## Hint

Evaluate both expressions with $f(x) = ax^2+bx+c$ and compare. Use $(m+h)^2 - (m-h)^2 = 4mh$ and $(m+h)^3 - (m-h)^3 = 6m^2h + 2h^3$.

## Solution

**The integral.**
$$\int_{m-h}^{m+h} (ax^2 + bx + c)\,dx = \frac{a}{3}\left[(m+h)^3 - (m-h)^3\right] + \frac{b}{2}\left[(m+h)^2 - (m-h)^2\right] + 2ch.$$
Using $(m+h)^3 - (m-h)^3 = 6m^2h + 2h^3$ and $(m+h)^2 - (m-h)^2 = 4mh$,
$$= \frac{a}{3}(6m^2h + 2h^3) + \frac{b}{2}(4mh) + 2ch = 2am^2h + \frac{2ah^3}{3} + 2bmh + 2ch = \frac{h}{3}\left[a(6m^2 + 2h^2) + b(6m) + 6c\right].$$

**The Parabolic expression.**
$$f(m-h) + f(m+h) = a\left[(m-h)^2 + (m+h)^2\right] + b(2m) + 2c = a(2m^2 + 2h^2) + 2bm + 2c,$$
and $4f(m) = 4am^2 + 4bm + 4c$. Adding,
$$f(m-h) + 4f(m) + f(m+h) = a(6m^2 + 2h^2) + 6bm + 6c,$$
so
$$\frac{h}{3}[f(m-h) + 4f(m) + f(m+h)] = \frac{h}{3}\left[a(6m^2 + 2h^2) + b(6m) + 6c\right].$$
Both expressions agree. $\blacksquare$
