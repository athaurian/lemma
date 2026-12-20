---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q118"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.2, Problem Set 1.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps12"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 76 / book p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $|f(x)| < B$ for $|x - a| < 1$ and $\lim_{x\to a} g(x) = 0$, then $\lim_{x\to a} f(x)g(x) = 0$.

## Hint

Bound $|f(x)g(x)| \le B|g(x)|$ and make $|g(x)| < \varepsilon/B$.

## Solution

Given $\varepsilon > 0$, choose $\delta \le 1$ such that $0 < |x - a| < \delta$ implies $|g(x)| < \varepsilon/B$. Then for such $x$,
$$|f(x)g(x)| = |f(x)|\,|g(x)| < B\cdot\frac{\varepsilon}{B} = \varepsilon.$$
Hence $\lim_{x\to a} f(x)g(x) = 0$.
