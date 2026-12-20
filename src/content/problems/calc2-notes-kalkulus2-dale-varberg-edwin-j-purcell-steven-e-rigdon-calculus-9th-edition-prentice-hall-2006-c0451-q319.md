---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q319"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 43
question_label: "9.3 Exercise 43"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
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

43. Show that the error used in approximating $S$ by $S_n$ satisfies

$$E_n \ge \int_{n+1}^{\infty} f(x)\,dx$$

where the notation is the same as in the discussion preceding Example 5.

## Hint

For a decreasing $f$, compare each term $f(k)$ with the integral over $[k, k+1]$.

## Solution

Here $S = \sum_{k=1}^{\infty} a_k$ with $a_k = f(k)$ and $f$ positive and decreasing, $S_n = \sum_{k=1}^n a_k$, and $E_n = S - S_n = \sum_{k=n+1}^{\infty} f(k)$.

Since $f$ is decreasing, on $[k, k+1]$ we have $f(x) \le f(k)$, hence

$$\int_k^{k+1} f(x)\,dx \le f(k).$$

Summing over $k = n+1, n+2, \ldots$ gives

$$\int_{n+1}^{\infty} f(x)\,dx = \sum_{k=n+1}^{\infty}\int_k^{k+1} f(x)\,dx \le \sum_{k=n+1}^{\infty} f(k) = E_n.$$

Together with the upper bound $E_n \le \int_n^{\infty} f(x)\,dx$ (from $f(k+1) \le \int_k^{k+1} f$), this pins the error between two consecutive tail integrals.
