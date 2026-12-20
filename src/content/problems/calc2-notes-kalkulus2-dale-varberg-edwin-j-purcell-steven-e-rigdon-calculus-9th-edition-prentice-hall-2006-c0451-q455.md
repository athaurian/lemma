---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q455"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 32
question_label: "9.6 Exercise 32"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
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

Find the radius of convergence of
$$\sum_{n=0}^{\infty} \frac{(pn)!}{(n!)^p}x^n$$
where $p$ is a positive integer.

## Hint

Apply the Absolute Ratio Test and simplify the ratio of consecutive terms.

## Solution

Apply the Ratio Test to the absolute values, with $u_n = \frac{(pn)!}{(n!)^p}x^n$:
$$\left|\frac{u_{n+1}}{u_n}\right| = \frac{(pn+p)!}{(pn)!}\cdot\frac{(n!)^p}{((n+1)!)^p}|x| = \frac{(pn+1)(pn+2)\cdots(pn+p)}{(n+1)^p}|x|.$$
The numerator is a product of $p$ factors, each asymptotic to $pn$, and the denominator is $(n+1)^p \sim n^p$. Hence
$$\left|\frac{u_{n+1}}{u_n}\right| \longrightarrow p^p |x|.$$
The series converges when $p^p|x| < 1$. The radius of convergence is $\boxed{R = \frac{1}{p^p}}$.
