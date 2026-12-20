---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q297"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 21
question_label: "9.3 Exercise 21"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q297.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-22, use any test developed so far, including any from Section 9.2, to decide about the convergence or divergence of the series. Give a reason for your conclusion.

21. $\sum_{k=1}^{\infty}\dfrac{\tan^{-1}k}{1+k^2}$

## Hint

Use the Integral Test with the substitution $u = \tan^{-1}x$.

## Solution

Take $f(x) = \dfrac{\tan^{-1}x}{1+x^2}$, continuous, positive, and decreasing on $[1, \infty)$. With $u = \tan^{-1}x$, $du = dx/(1+x^2)$:

$$\int_1^{\infty}\frac{\tan^{-1}x}{1+x^2}\,dx = \left[\frac{1}{2}(\tan^{-1}x)^2\right]_1^{\infty} = \frac{1}{2}\left(\frac{\pi}{2}\right)^2 - \frac{1}{2}\left(\frac{\pi}{4}\right)^2 = \frac{3\pi^2}{32},$$

which is finite. By the Integral Test the series **converges**.
