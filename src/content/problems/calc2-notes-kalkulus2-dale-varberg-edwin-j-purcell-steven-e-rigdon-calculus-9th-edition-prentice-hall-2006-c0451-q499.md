---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q499"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 34
question_label: "9.7 Exercise 34"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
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

Let $y = y(x) = \sum_{n=0}^{\infty} \frac{f_n}{n!}x^n$, where $f_n$ is as in Problem 33. Show that $y$ satisfies the differential equation $y'' - y' - y = 0$.

## Hint

Express $y'$ and $y''$ as series in $x^n/n!$ and use the recurrence.

## Solution

Differentiate the series term by term:
$$y' = \sum_{n=1}^{\infty}\frac{f_n}{(n-1)!}x^{n-1} = \sum_{n=0}^{\infty}\frac{f_{n+1}}{n!}x^n, \qquad y'' = \sum_{n=0}^{\infty}\frac{f_{n+2}}{n!}x^n.$$
Then
$$y'' - y' - y = \sum_{n=0}^{\infty}\frac{f_{n+2} - f_{n+1} - f_n}{n!}x^n = 0,$$
because $f_{n+2} = f_{n+1} + f_n$ for every $n$.
