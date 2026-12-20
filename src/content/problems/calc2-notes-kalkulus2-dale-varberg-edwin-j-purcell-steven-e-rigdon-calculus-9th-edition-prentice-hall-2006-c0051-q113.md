---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q113"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.2, Problem Set 1.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps12"
question_number: 23
question_label: "23"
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

Prove that if $\lim_{x\to c} f(x) = L$ and $\lim_{x\to c} f(x) = M$, then $L = M$.

## Hint

Compare both limits to the same value $f(x)$ for $x$ close to $c$ and use the triangle inequality.

## Solution

Let $\varepsilon > 0$. Choose $\delta_1 > 0$ with $0 < |x - c| < \delta_1 \Rightarrow |f(x) - L| < \varepsilon/2$, and $\delta_2 > 0$ with $0 < |x - c| < \delta_2 \Rightarrow |f(x) - M| < \varepsilon/2$. Pick any $x$ with $0 < |x - c| < \min(\delta_1, \delta_2)$. Then
$$|L - M| \le |L - f(x)| + |f(x) - M| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
Since $\varepsilon$ was arbitrary, $|L - M| = 0$, so $L = M$.
