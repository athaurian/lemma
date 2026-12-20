---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q501"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 36
question_label: "9.7 Exercise 36"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 497)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The number $e$ is readily calculated to as many digits as desired using the rapidly converging series
$$e = 1 + 1 + \frac{1}{2!} + \frac{1}{3!} + \frac{1}{4!} + \cdots$$
This series can also be used to show that $e$ is irrational. Do so by completing the following argument. Suppose that $e = p/q$, where $p$ and $q$ are positive integers. Choose $n > q$ and let
$$M = n!\left(e - 1 - 1 - \frac{1}{2!} - \frac{1}{3!} - \cdots - \frac{1}{n!}\right)$$
Now $M$ is a positive integer. (Why?) Also,
$$M = n!\left[\frac{1}{(n+1)!} + \frac{1}{(n+2)!} + \frac{1}{(n+3)!} + \cdots\right] = \frac{1}{n+1} + \frac{1}{(n+1)(n+2)} + \frac{1}{(n+1)(n+2)(n+3)} + \cdots < \frac{1}{n+1} + \frac{1}{(n+1)^2} + \frac{1}{(n+1)^3} + \cdots = \frac{1}{n}$$
which gives a contradiction (to what?).

## Hint

Count integrality and positivity of $M$, then compare with the geometric bound.

## Solution

$M$ is an integer: $n!\,e = n!\frac{p}{q}$ is an integer because $q$ divides $n!$ when $n > q$, and $n!\left(1 + 1 + \frac{1}{2!} + \cdots + \frac{1}{n!}\right)$ is an integer since $k!$ divides $n!$ for every $k \le n$. And $M > 0$ because the tail $\frac{1}{(n+1)!} + \cdots$ is positive.

$M < \frac{1}{n}$: the series tail is bounded by the geometric series
$$\frac{1}{n+1} + \frac{1}{(n+1)^2} + \cdots = \frac{1}{n}.$$
For $n \ge 2$, $0 < M < \frac{1}{n} \le \frac12$, which is impossible for a positive integer.

The contradiction is to the assumption that $e = p/q$ is rational. Hence $e$ is irrational.
