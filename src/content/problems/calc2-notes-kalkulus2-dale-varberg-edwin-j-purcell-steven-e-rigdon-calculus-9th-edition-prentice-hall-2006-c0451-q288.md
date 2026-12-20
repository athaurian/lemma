---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q288"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 12
question_label: "9.3 Exercise 12"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q288.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Integral Test to determine the convergence or divergence of each of the following series.

12. $\sum_{k=2}^{\infty}\dfrac{1000}{k(\ln k)^2}$

## Hint

Substitute $u = \ln x$ in $\int dx/(x(\ln x)^2)$.

## Solution

Take $f(x) = \dfrac{1000}{x(\ln x)^2}$, continuous, positive, and decreasing on $[2, \infty)$ (since $\ln x > 0$ there). With $u = \ln x$,

$$\int_2^{\infty}\frac{1000\,dx}{x(\ln x)^2} = \lim_{A\to\infty}\left[-\frac{1000}{\ln x}\right]_2^A = \frac{1000}{\ln 2},$$

which is finite. The integral converges, so the series **converges**.
