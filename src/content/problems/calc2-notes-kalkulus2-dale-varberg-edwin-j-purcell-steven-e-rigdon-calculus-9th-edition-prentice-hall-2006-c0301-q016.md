---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q016"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

Follow the directions of Problem 15 for the region $R$ bounded by $y = x^3 + 1$ and $y = 0$ and between $x = 0$ and $x = 2$.

## Hint

The four requested items are the area of $R$ and the volumes obtained by revolving $R$ about the $y$-axis, about $y = -1$, and about $x = 4$.

## Solution

The region is
$$R = \left\{(x, y) : 0 \le x \le 2,\ 0 \le y \le x^3 + 1\right\},$$
with $y$ running from $1$ to $9$. A vertical slice at $x$ has height $x^3 + 1$ and thickness $dx$.

(a) The area is
$$A = \int_{0}^{2}\left(x^3 + 1\right)dx.$$

(b) About the $y$-axis, a vertical slice sweeps a shell of radius $x$ and height $x^3 + 1$:
$$V = 2\pi\int_{0}^{2} x\left(x^3 + 1\right)dx.$$

(c) About the line $y = -1$, a vertical slice sweeps a washer with outer radius $x^3 + 2$ and inner radius $1$:
$$V = \pi\int_{0}^{2}\left[\left(x^3 + 2\right)^2 - 1\right]dx.$$

(d) About the line $x = 4$, a vertical slice sweeps a shell of radius $4 - x$ and height $x^3 + 1$:
$$V = 2\pi\int_{0}^{2}(4 - x)\left(x^3 + 1\right)dx.$$
