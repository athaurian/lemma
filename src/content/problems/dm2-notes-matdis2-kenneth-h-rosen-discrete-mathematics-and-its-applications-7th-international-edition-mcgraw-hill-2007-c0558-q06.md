---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 6
question_label: "Exercise 6"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 570 / book p. 549)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a closed form for the generating function for the sequence $\{a_n\}$, where

a) $a_n = -1$ for all $n = 0, 1, 2, \ldots$.

b) $a_n = 2^n$ for $n = 1, 2, 3, 4, \ldots$ and $a_0 = 0$.

c) $a_n = n - 1$ for $n = 0, 1, 2, \ldots$.

d) $a_n = 1/(n + 1)!$ for $n = 0, 1, 2, \ldots$.

e) $a_n = \binom{n}{2}$ for $n = 0, 1, 2, \ldots$.

f) $a_n = \binom{10}{n + 1}$ for $n = 0, 1, 2, \ldots$.

## Hint

For (b) subtract the missing $n = 0$ term, for (d) relate to $e^x$, and for (f) factor out $(1+x)^{10} - 1$.

## Solution

a) $G(x) = -(1 + x + x^2 + \cdots) = -\dfrac{1}{1 - x}.$

b) The full series $1/(1 - 2x)$ has constant term $1$, but $a_0 = 0$:
$$G(x) = (1 + 2x + 4x^2 + \cdots) - 1 = \frac{1}{1 - 2x} - 1 = \frac{2x}{1 - 2x}.$$

c) Using $\sum n x^n = x/(1-x)^2$:
$$G(x) = \sum_{n \ge 0} (n - 1)x^n = \frac{x}{(1 - x)^2} - \frac{1}{1 - x} = \frac{2x - 1}{(1 - x)^2}.$$

d) Since $e^x = \sum_{n \ge 0} x^n/n!$,
$$G(x) = \sum_{n \ge 0} \frac{x^n}{(n + 1)!} = \frac{1}{x}\left(e^x - 1\right) = \frac{e^x - 1}{x}.$$

e) Shift the known series $1/(1-x)^3 = \sum_{k \ge 0} \binom{k+2}{2}x^k$:
$$\frac{x^2}{(1 - x)^3} = x^2 \sum_{k \ge 0} \binom{k + 2}{2} x^k = \sum_{n \ge 2} \binom{n}{2} x^n,$$
and $\binom{0}{2} = \binom{1}{2} = 0$, so $G(x) = \dfrac{x^2}{(1 - x)^3}.$

f) Factor $x$ out of the binomial:
$$G(x) = \sum_{n \ge 0} \binom{10}{n+1} x^n = \frac{1}{x}\sum_{n \ge 0} \binom{10}{n+1} x^{n+1} = \frac{(1 + x)^{10} - 1}{x}.$$
