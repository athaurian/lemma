---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q459"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 36
question_label: "9.6 Exercise 36"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 492)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Refer to Problem 52 of Section 9.1, where the Fibonacci sequence $f_1, f_2, f_3, \ldots$ was defined. Find the radius of convergence of $\sum_{n=1}^{\infty} f_n x^n$.

## Hint

Use the closed form growth of the Fibonacci numbers.

## Solution

The Fibonacci sequence satisfies $f_{n+1} = f_n + f_{n-1}$ with $f_1 = f_2 = 1$, and it grows like $\phi^n$, where $\phi = \frac{1+\sqrt5}{2}$ is the positive root of $\phi^2 = \phi + 1$.

Indeed, $\frac{f_{n+1}}{f_n} \to \phi$, as follows from $\frac{f_{n+1}}{f_n} = 1 + \frac{f_{n-1}}{f_n}$: if the limit $L$ exists, $L = 1 + \frac{1}{L}$, so $L = \phi$. Hence
$$\lim_{n\to\infty}\left|\frac{f_{n+1}x^{n+1}}{f_n x^n}\right| = \phi|x|,$$
and the series converges when $|x| < \frac{1}{\phi}$. Since $\frac{1}{\phi} = \frac{2}{1+\sqrt5} = \frac{\sqrt5 - 1}{2}$, the radius of convergence is $\boxed{R = \frac{\sqrt5 - 1}{2} \approx 0.618}$.
