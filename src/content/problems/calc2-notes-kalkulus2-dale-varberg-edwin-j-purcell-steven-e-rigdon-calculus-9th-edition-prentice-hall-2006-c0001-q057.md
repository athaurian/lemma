---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q057"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.1"
paper_slug: "varberg-calculus-9e-ps01"
question_number: 57
question_label: "57"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 16)"
rubric_files: []
has_diagram: false
---

## Problem

Show that between any two different real numbers there is a rational number. (Hint: If $a < b$, then $b-a > 0$, so there is a natural number $n$ such that $1/n < b-a$. Consider the set $\{k : k/n > b\}$ and use the fact that a set of integers that is bounded from below contains a least element.) Show that between any two different real numbers there are infinitely many rational numbers.

## Hint

Use the Archimedean property to find a grid of spacing $1/n$ finer than $b-a$, then take the first grid point above $a$.

## Solution

Let $a < b$. Since $b-a > 0$, the Archimedean property gives a natural number $n$ with $1/n < b-a$. Let $m$ be the least integer with $m/n > a$ (such an integer exists because the set of integers $k$ with $k/n > a$ is nonempty and bounded below). Then $(m-1)/n \leq a$, so
$$\frac{m}{n} \leq a + \frac{1}{n} < a + (b-a) = b.$$
Thus $a < \frac{m}{n} < b$, and $\frac{m}{n}$ is rational. For infinitely many, apply the same argument to each pair $a < \frac{m}{n}$ and then to $\frac{m}{n} < b$, repeating this process: each step produces a new rational strictly inside a strictly smaller interval, so the rationals produced are all distinct.
