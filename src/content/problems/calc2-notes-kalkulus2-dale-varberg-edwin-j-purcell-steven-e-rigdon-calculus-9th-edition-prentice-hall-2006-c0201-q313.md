---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q313"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 61
question_label: "4.1 Exercise 61"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 232)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A_a^b$ denote the area under the curve $y = x^2$ over the interval $[a, b]$.

(a) Prove that $A_0^b = b^3/3$. Hint: $\Delta x = b/n$, so $x_i = ib/n$; use circumscribed polygons.

(b) Show that $A_a^b = b^3/3 - a^3/3$. Assume that $a \ge 0$.

## Hint

For (a) sum $x_i^2\Delta x$ over $i = 1,\ldots,n$ and use $\sum i^2$. For (b) split $[a,b] = [0,b] \setminus [0,a)$.

## Solution

**(a)** With $\Delta x = \frac bn$ and $x_i = \frac{ib}{n}$ (right endpoints, $x^2$ increasing on $[0,b]$),
$$A_n = \sum_{i=1}^{n}\left(\frac{ib}{n}\right)^2\frac bn = \frac{b^3}{n^3}\sum_{i=1}^n i^2 = \frac{b^3}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}.$$
As $n \to \infty$, $\frac{n(n+1)(2n+1)}{6n^3} \to \frac13$, hence
$$A_0^b = \frac{b^3}{3}.$$

**(b)** For $0 \le a < b$, the region over $[a,b]$ is the region over $[0,b]$ minus the region over $[0,a]$, so by (a)
$$A_a^b = A_0^b - A_0^a = \frac{b^3}{3} - \frac{a^3}{3}.$$
