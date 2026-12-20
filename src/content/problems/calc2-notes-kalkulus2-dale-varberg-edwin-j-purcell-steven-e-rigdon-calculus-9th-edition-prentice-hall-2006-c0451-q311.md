---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q311"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 35
question_label: "9.3 Exercise 35"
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

35. Use diagrams, as in Figure 1, to show that

$$\ln(n+1) < 1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n} < 1 + \ln n.$$

Hint: $\int_1^n (1/x)\,dx = \ln n$.

## Hint

Compare the area under $y=1/x$ with right-endpoint and left-endpoint rectangles of width 1.

## Solution

**Left inequality.** On $[k, k+1]$ the function $1/x$ is at most $1/k$, so the rectangle of height $1/k$ contains the region under the curve:

$$\int_k^{k+1}\frac{dx}{x} < \frac{1}{k}.$$

Summing for $k = 1, \ldots, n$,

$$\ln(n+1) = \int_1^{n+1}\frac{dx}{x} < \sum_{k=1}^{n}\frac{1}{k}.$$

**Right inequality.** On $[k-1, k]$ the function $1/x$ is at least $1/k$, so

$$\frac{1}{k} \le \int_{k-1}^{k}\frac{dx}{x}.$$

Summing for $k = 2, \ldots, n$ and adding $1$ for the first term,

$$1 + \frac{1}{2} + \cdots + \frac{1}{n} \le 1 + \int_1^{n}\frac{dx}{x} = 1 + \ln n.$$
