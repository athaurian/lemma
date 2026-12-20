---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q266"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 40
question_label: "9.2 Exercise 40"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q266.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

40. Use the fact that

$$\sum_{x=1}^{\infty} xp^{x} = \frac{p}{(1-p)^{2}}$$

(which we will derive in Section 9.7) to find the expected value of the random variable $X$ in Problem 39.

## Hint

$E[X] = \sum k\left(\frac{5}{6}\right)^{k-1}\frac{1}{6}$. Factor out constants to match the given formula with $p = \frac{5}{6}$.

## Solution

From Problem 39, $P(X = k) = \left(\frac{5}{6}\right)^{k-1}\frac{1}{6}$, so

$$E[X] = \sum_{k=1}^{\infty} k\left(\frac{5}{6}\right)^{k-1}\frac{1}{6} = \frac{1}{6}\cdot\frac{6}{5}\sum_{k=1}^{\infty} k\left(\frac{5}{6}\right)^{k} = \frac{1}{5}\sum_{k=1}^{\infty} k\left(\frac{5}{6}\right)^{k}.$$

Apply the given formula with $p = \frac{5}{6}$:

$$\sum_{k=1}^{\infty} k\left(\frac{5}{6}\right)^{k} = \frac{5/6}{(1/6)^{2}} = \frac{5/6}{1/36} = 30.$$

Therefore

$$E[X] = \frac{1}{5}\cdot 30 = 6.$$

The expected number of rolls needed to see a $6$ is $6$.
