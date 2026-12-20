---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q163"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.3, Problem Set 1.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps13"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 82 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

Find examples to show that if
(a) $\lim_{x\to c}[f(x) + g(x)]$ exists, this does not imply that either $\lim_{x\to c} f(x)$ or $\lim_{x\to c} g(x)$ exists;
(b) $\lim_{x\to c}[f(x)\cdot g(x)]$ exists, this does not imply that either $\lim_{x\to c} f(x)$ or $\lim_{x\to c} g(x)$ exists.

## Hint

Let $f$ be $1$ on rationals and $0$ on irrationals (or $1$ and $-1$), and choose $g$ so the sum or product cancels the oscillation. Take $c = 0$.

## Solution

(a) Let $f(x) = 1$ if $x$ is rational and $f(x) = 0$ if $x$ is irrational, and let $g(x) = 1 - f(x)$. Then $f(x) + g(x) = 1$ for all $x$, so the sum has limit $1$ at $c = 0$, but neither $f$ nor $g$ has a limit there, since rational and irrational sequences give different values.

(b) Let $f(x) = 1$ if $x$ is rational and $f(x) = -1$ if $x$ is irrational, and let $g = f$. Then $f(x)g(x) = 1$ for all $x$, so the product has limit $1$ at $c = 0$, but neither $f$ nor $g$ has a limit there.
