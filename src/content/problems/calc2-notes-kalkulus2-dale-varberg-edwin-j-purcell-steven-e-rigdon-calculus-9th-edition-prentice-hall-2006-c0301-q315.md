---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q315"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-14, show that $f$ has an inverse by showing that it is strictly monotonic (see Example 1).

$f(\theta) = \cos\theta$, $0 \le \theta \le \pi$

## Hint

Differentiate and locate the sign of $f'$ on the given interval.

## Solution

Differentiate:
$$f'(\theta) = -\sin\theta.$$
On the interval $[0, \pi]$ we have $\sin\theta \ge 0$, so $f'(\theta) \le 0$, with equality only at the endpoints $\theta = 0$ and $\theta = \pi$. On the open interval $(0, \pi)$ the derivative is strictly negative.

Hence $f$ is strictly decreasing on $[0, \pi]$. Indeed, $\cos$ decreases from $1$ at $\theta = 0$ to $-1$ at $\theta = \pi$. A strictly monotonic function is one-to-one, so $f$ has an inverse, namely $\arccos$ on $[-1, 1]$.

$$\boxed{f(\theta) = \cos\theta \text{ is strictly decreasing on } [0,\pi], \text{ so it is invertible.}}$$
