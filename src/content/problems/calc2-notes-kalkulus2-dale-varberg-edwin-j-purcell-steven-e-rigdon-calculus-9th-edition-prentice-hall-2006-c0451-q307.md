---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q307"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 31
question_label: "9.3 Exercise 31"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q307.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For the series given in Problems 27-32, determine how large $n$ must be so that using the $n$th partial sum to approximate the series gives an error of no more than $0.0002$.

31. $\sum_{k=1}^{\infty}\dfrac{k}{1+k^4}$

## Hint

Substitute $u = x^2$ in the error integral.

## Solution

With $f(x) = \dfrac{x}{1+x^4}$ and $u = x^2$,

$$E_n < \int_n^{\infty}\frac{x\,dx}{1+x^4} = \frac{1}{2}\int_{n^2}^{\infty}\frac{du}{1+u^2} = \frac{1}{2}\left(\frac{\pi}{2}-\tan^{-1}(n^2)\right).$$

We need $\dfrac{\pi}{2}-\tan^{-1}(n^2) \le 0.0004$, i.e. $n^2 \ge \cot(0.0004) \approx 2500$, so $n \ge 50$. Thus $n = 50$ suffices.
