---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q280"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 4
question_label: "9.3 Exercise 4"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q280.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Integral Test to determine the convergence or divergence of each of the following series.

$\sum_{k=1}^{\infty}\dfrac{3}{2k^2+1}$

## Hint

Use $f(x) = 3/(2x^2+1)$ and integrate to an arctangent.

## Solution

Take $f(x) = \dfrac{3}{2x^2+1}$, continuous, positive, and decreasing on $[1, \infty)$. Then

$$\int_1^{\infty}\frac{3\,dx}{2x^2+1} = \lim_{A\to\infty}\frac{3}{\sqrt{2}}\left[\tan^{-1}(\sqrt{2}x)\right]_1^A = \frac{3}{\sqrt{2}}\left(\frac{\pi}{2} - \tan^{-1}\sqrt{2}\right),$$

a finite number. The integral converges, so by the Integral Test the series **converges**.
