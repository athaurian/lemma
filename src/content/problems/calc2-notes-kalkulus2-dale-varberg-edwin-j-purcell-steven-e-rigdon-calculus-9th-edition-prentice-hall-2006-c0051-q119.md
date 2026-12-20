---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q119"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.2, Problem Set 1.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps12"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 76 / book p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $\lim_{x\to a} f(x) = L$ and that $f(a)$ exists (though it may be different from $L$). Prove that $f$ is bounded on some interval containing $a$; that is, show that there is an interval $(c, d)$ with $c < a < d$ and a constant $M$ such that $|f(x)| \le M$ for all $x$ in $(c, d)$.

## Hint

Use the limit with $\varepsilon = 1$ to bound $f(x)$ near $a$, and handle $x = a$ separately with $|f(a)|$.

## Solution

Take $\varepsilon = 1$. There is $\delta > 0$ such that $0 < |x - a| < \delta$ implies $|f(x) - L| < 1$, hence $|f(x)| < |L| + 1$. Let $(c, d) = (a - \delta, a + \delta)$ and set $M = \max(|L| + 1, |f(a)|)$. Then for every $x \in (c, d)$ with $x \ne a$ we have $|f(x)| < |L| + 1 \le M$, and $|f(a)| \le M$ by construction.
