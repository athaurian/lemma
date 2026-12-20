---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q374"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 1
question_label: "9.5 Exercise 1"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q374.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 487)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, show that each alternating series converges, and then estimate the error made by using the partial sum $S_9$ as an approximation to the sum $S$ of the series (see Examples 1-3).

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{2}{3n+1}$$

## Hint

Check that the term sizes decrease to zero, then bound the error by the first omitted term.

## Solution

The series is alternating with term sizes $b_n = \frac{2}{3n+1}$. Since $3n+1$ increases, $b_n$ decreases, and $\lim_{n\to\infty} b_n = 0$. By the Alternating Series Test it converges.

The error of $S_9$ is at most the size of the first omitted term:
$$|S - S_9| \le b_{10} = \frac{2}{3(10)+1} = \boxed{\frac{2}{31} \approx 0.0645}.$$
