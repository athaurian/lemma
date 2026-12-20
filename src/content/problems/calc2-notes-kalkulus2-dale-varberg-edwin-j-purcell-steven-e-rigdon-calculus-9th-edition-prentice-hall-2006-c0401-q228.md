---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q228"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 28
question_label: "7.4 Exercise 28"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q228.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The region of Problem 27 is revolved about the $y$-axis. Find the volume of the resulting solid.

## Hint

Use cylindrical shells, $V = 2\pi\int_{0}^{1}\frac{x\,dx}{x^{2}+2x+5}$, then complete the square.

## Solution

The region is the same as in Problem 27: bounded by $y = 1/(x^{2}+2x+5)$, $y = 0$, $x = 0$, $x = 1$. By the shell method,

$$V = 2\pi\int_{0}^{1}\frac{x}{x^{2}+2x+5}\,dx.$$

With $u = x+1$, $x = u-1$ and $dx = du$, so

$$\int\frac{x\,dx}{x^{2}+2x+5} = \int\frac{u-1}{u^{2}+4}\,du = \frac{1}{2}\ln\left(u^{2}+4\right)-\frac{1}{2}\arctan\frac{u}{2}.$$

From $u = 1$ to $u = 2$ this is

$$\frac{1}{2}\left(\ln 8-\ln 5\right)-\frac{1}{2}\left(\frac{\pi}{4}-\arctan\frac{1}{2}\right) = \frac{1}{2}\ln\frac{8}{5}-\frac{\pi}{8}+\frac{1}{2}\arctan\frac{1}{2}.$$

Multiplying by $2\pi$,

$$\boxed{V = \pi\ln\frac{8}{5}-\frac{\pi^{2}}{4}+\pi\arctan\frac{1}{2}}.$$
