---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q326"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 57
question_label: "57"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 99 / book p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that $f$ is continuous at $c$ if and only if $\lim_{h\to 0} f(c + h) = f(c)$.

## Hint

Set $h = x - c$. Then $x \to c$ is the same as $h \to 0$, and $x = c$ corresponds to $h = 0$.

## Solution

$f$ is continuous at $c$ means $\lim_{x\to c} f(x) = f(c)$: for every $\varepsilon > 0$ there is $\delta > 0$ such that $0 < |x - c| < \delta$ implies $|f(x) - f(c)| < \varepsilon$.

Substituting $h = x - c$ turns $0 < |x - c| < \delta$ into $0 < |h| < \delta$ and $|f(x) - f(c)|$ into $|f(c + h) - f(c)|$. So the condition is exactly: for every $\varepsilon > 0$ there is $\delta > 0$ such that $0 < |h| < \delta$ implies $|f(c + h) - f(c)| < \varepsilon$, which is the statement $\lim_{h\to 0} f(c + h) = f(c)$.
