---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q316"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 64
question_label: "4.1 Exercise 64"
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

From Special Sum Formulas 1-4 you might guess that
$$1^m + 2^m + 3^m + \cdots + n^m = \frac{n^{m+1}}{m+1} + C_n$$
where $C_n$ is a polynomial in $n$ of degree $m$. Assume that this is true (which it is) and, for $a \ge 0$, let $A_a^b(x^m)$ be the area under the curve $y = x^m$ over the interval $[a, b]$.

(a) Prove that $A_0^b(x^m) = \frac{b^{m+1}}{m+1}$.

(b) Show that $A_a^b(x^m) = \frac{b^{m+1}}{m+1} - \frac{a^{m+1}}{m+1}$.

## Hint

Use circumscribed polygons with $\Delta x = b/n$ and $x_i = ib/n$, and note that $C_n/n^{m+1} \to 0$.

## Solution

**(a)** With $\Delta x = \frac bn$ and $x_i = \frac{ib}{n}$ (circumscribed for $x^m$ on $[0,b]$),
$$A_n = \sum_{i=1}^n\left(\frac{ib}{n}\right)^m\frac bn = \frac{b^{m+1}}{n^{m+1}}\sum_{i=1}^n i^m = \frac{b^{m+1}}{n^{m+1}}\left[\frac{n^{m+1}}{m+1} + C_n\right] = \frac{b^{m+1}}{m+1} + b^{m+1}\frac{C_n}{n^{m+1}}.$$
Since $C_n$ has degree $m$, $\frac{C_n}{n^{m+1}} \to 0$, and therefore
$$A_0^b(x^m) = \lim_{n\to\infty} A_n = \frac{b^{m+1}}{m+1}.$$

**(b)** For $0 \le a < b$, the region over $[a,b]$ is the region over $[0,b]$ minus the region over $[0,a]$:
$$A_a^b(x^m) = A_0^b(x^m) - A_0^a(x^m) = \frac{b^{m+1}}{m+1} - \frac{a^{m+1}}{m+1}.$$
