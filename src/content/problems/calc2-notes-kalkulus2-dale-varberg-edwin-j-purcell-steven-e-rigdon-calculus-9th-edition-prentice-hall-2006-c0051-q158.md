---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q158"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.3, Problem Set 1.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps13"
question_number: 35
question_label: "35"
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

Prove Statement 6 of Theorem A. Hint:
$$|f(x)g(x) - LM| = |f(x)g(x) - Lg(x) + Lg(x) - LM|$$
$$= |g(x)[f(x) - L] + L[g(x) - M]|$$
$$\le |g(x)|\,|f(x) - L| + |L|\,|g(x) - M|$$
Now show that if $\lim_{x\to c} g(x) = M$, then there is a number $\delta_1$ such that $0 < |x - c| < \delta_1 \Rightarrow |g(x)| < |M| + 1$.

## Hint

Get $\delta_1$ from the definition of $\lim g = M$ with $\varepsilon = 1$, then make each of the two terms smaller than $\varepsilon/2$.

## Solution

Given $\varepsilon > 0$. Since $\lim_{x\to c} g(x) = M$, taking $\varepsilon = 1$ gives $\delta_1 > 0$ such that $0 < |x - c| < \delta_1$ implies $|g(x) - M| < 1$, hence $|g(x)| < |M| + 1$.

Choose $\delta_2 > 0$ such that $0 < |x - c| < \delta_2$ implies $|f(x) - L| < \dfrac{\varepsilon}{2(|M| + 1)}$, and $\delta_3 > 0$ such that $0 < |x - c| < \delta_3$ implies $|g(x) - M| < \dfrac{\varepsilon}{2(|L| + 1)}$.

For $0 < |x - c| < \delta = \min(\delta_1, \delta_2, \delta_3)$:
$$|f(x)g(x) - LM| \le |g(x)|\,|f(x) - L| + |L|\,|g(x) - M| < (|M| + 1)\frac{\varepsilon}{2(|M| + 1)} + |L|\frac{\varepsilon}{2(|L| + 1)} < \varepsilon.$$
Hence $\lim_{x\to c} f(x)g(x) = LM$.
