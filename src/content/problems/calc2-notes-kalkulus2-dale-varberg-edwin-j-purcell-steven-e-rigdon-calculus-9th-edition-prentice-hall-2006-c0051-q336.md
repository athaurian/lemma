---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q336"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 67
question_label: "67"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 99 / book p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f(x + y) = f(x) + f(y)$ for all $x$ and $y$ and suppose that $f$ is continuous at $x = 0$.
(a) Prove that $f$ is continuous everywhere.
(b) Prove that there is a constant $m$ such that $f(t) = mt$ for all $t$ (see Problem 43 of Section 0.5).

## Hint

For (a), $f(c + h) - f(c) = f(h) - f(0)$ and $f(0) = 0$. For (b), $f(n) = nf(1)$ for integers, then for rationals, then extend by continuity.

## Solution

First note $f(0) = f(0) + f(0)$, so $f(0) = 0$.

(a) For any $c$ and $h$, $f(c + h) - f(c) = f(c) + f(h) - f(c) = f(h) = f(h) - f(0)$. Since $f$ is continuous at $0$, $f(h) \to f(0) = 0$ as $h \to 0$, so $f(c + h) \to f(c)$. By Problem 57, $f$ is continuous at $c$, for every $c$.

(b) Let $m = f(1)$. By additivity, $f(n) = nm$ for every positive integer $n$, $f(-n) = -nm$, and $f(p/q) = \dfrac{p}{q}m$ for rational $p/q$ (since $q\,f(p/q) = f(p) = pm$). For any real $t$, choose rationals $r_n \to t$. Continuity gives $f(t) = \lim f(r_n) = \lim r_n m = tm$.
