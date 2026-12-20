---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q316"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 40
question_label: "9.3 Exercise 40"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

40. Now that we have shown the existence of Euler's constant the hard way (Problems 35-37), we will solve a much more general problem the easy way and watch $\gamma$ appear out of thin air, so to speak. Let $f$ be continuous and decreasing on $[1, \infty)$ and let

$$B_n = f(1) + f(2) + \cdots + f(n) - \int_1^{n+1} f(x)\,dx.$$

Note that $B_n$ is the area of the shaded region in Figure 3.

(a) Why is it obvious that $B_n$ increases with $n$?

(b) Show that $B_n \le f(1)$. Hint: Simply shift all the little shaded pieces leftward into the first rectangle.

(c) Conclude that $\lim_{n\to\infty} B_n$ exists.

(d) How do we get $\gamma$ out of this?

## Hint

Each piece of $B_n$ is $\int_k^{k+1}[f(k)-f(x)]\,dx$, a positive area that fits inside the first rectangle.

## Solution

Write $B_n$ as a sum of pieces over $[k, k+1]$:

$$B_n = \sum_{k=1}^{n}\int_k^{k+1}\left[f(k) - f(x)\right]dx.$$

(a) Since $f$ is decreasing, $f(k) - f(x) \ge 0$ on $[k, k+1]$, so each piece has nonnegative area. When $n$ grows to $n+1$ a new nonnegative piece is added, hence $B_{n+1} \ge B_n$: $B_n$ increases with $n$.

(b) On $[k, k+1]$, $f(x) \ge f(k+1)$, so the piece is at most $f(k) - f(k+1)$ in height, and more precisely it is a subregion of the rectangle $[k, k+1] \times [f(k+1), f(k)]$, which is no larger than the first rectangle moved right. Shifting all the pieces leftward into the first rectangle (where $f$ is largest) shows

$$B_n = \sum_{k=1}^{n}\int_k^{k+1}\left[f(k)-f(x)\right]dx \le \sum_{k=1}^{n}\int_k^{k+1}\left[f(k)-f(k+1)\right]dx = f(1) - f(n+1) < f(1).$$

(c) $\{B_n\}$ is increasing and bounded above by $f(1)$, so by Theorem D the limit $\lim_{n\to\infty}B_n$ exists.

(d) Take $f(x) = 1/x$. Then

$$B_n = 1 + \frac{1}{2} + \cdots + \frac{1}{n} - \ln(n+1) \to \gamma,$$

since this is the sequence $B_n$ of Problem 36. Thus Euler's constant is the special case of this general phenomenon for $f(x) = 1/x$.
