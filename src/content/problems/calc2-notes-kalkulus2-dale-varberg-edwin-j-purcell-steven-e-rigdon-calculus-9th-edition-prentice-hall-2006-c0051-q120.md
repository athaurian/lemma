---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q120"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.2, Problem Set 1.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps12"
question_number: 30
question_label: "30"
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

Prove that if $f(x) \le g(x)$ for all $x$ in some deleted interval about $a$ and if $\lim_{x\to a} f(x) = L$ and $\lim_{x\to a} g(x) = M$, then $L \le M$.

## Hint

Suppose $L > M$ and pick $\varepsilon = (L - M)/2$ to force $g(x) < f(x)$ near $a$.

## Solution

Suppose for contradiction that $L > M$ and let $\varepsilon = \dfrac{L - M}{2} > 0$. Choose $\delta > 0$ such that for $0 < |x - a| < \delta$ both $|f(x) - L| < \varepsilon$ and $|g(x) - M| < \varepsilon$. Then
$$f(x) > L - \varepsilon = \frac{L + M}{2} = M + \varepsilon > g(x),$$
which contradicts $f(x) \le g(x)$ near $a$. Hence $L \le M$.
