---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q310"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 34
question_label: "9.3 Exercise 34"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

34. Does $\sum_{n=3}^{\infty}1/[n\cdot\ln n\cdot\ln(\ln n)]$ converge or diverge? Explain.

## Hint

Substitute $u = \ln(\ln x)$ in the corresponding integral.

## Solution

Take $f(x) = 1/(x\ln x\ln(\ln x))$, positive and decreasing on $[3, \infty)$ (where $\ln\ln x > 0$). With $u = \ln(\ln x)$, $du = \dfrac{dx}{x\ln x}$, so

$$\int_3^{\infty}\frac{dx}{x\ln x\ln(\ln x)} = \int_{\ln\ln 3}^{\infty}\frac{du}{u} = \lim_{A\to\infty}\left[\ln u\right]_{\ln\ln 3}^{A} = \infty.$$

The integral diverges, so by the Integral Test the series **diverges**.
