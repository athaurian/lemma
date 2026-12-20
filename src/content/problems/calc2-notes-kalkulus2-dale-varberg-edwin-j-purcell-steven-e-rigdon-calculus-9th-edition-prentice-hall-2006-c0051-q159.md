---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q159"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.3, Problem Set 1.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps13"
question_number: 36
question_label: "36"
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

Prove Statement 7 of Theorem A by first giving an $\varepsilon$-$\delta$ proof that $\lim_{x\to c}[1/g(x)] = 1/[\lim_{x\to c} g(x)]$ and then applying Statement 6.

## Hint

Write $\left|\frac{1}{g(x)} - \frac{1}{M}\right| = \frac{|M - g(x)|}{|g(x)|\,|M|}$ and keep $|g(x)|$ away from $0$ using $|g(x)| > |M|/2$ near $c$.

## Solution

Let $\lim_{x\to c} g(x) = M \ne 0$. Given $\varepsilon > 0$, first choose $\delta_1 > 0$ such that $0 < |x - c| < \delta_1$ implies $|g(x) - M| < |M|/2$. Then $|g(x)| > |M|/2$. Next choose $\delta_2 > 0$ such that $0 < |x - c| < \delta_2$ implies $|g(x) - M| < \varepsilon|M|^2/2$. For $0 < |x - c| < \min(\delta_1, \delta_2)$,
$$\left|\frac{1}{g(x)} - \frac{1}{M}\right| = \frac{|M - g(x)|}{|g(x)|\,|M|} < \frac{\varepsilon|M|^2/2}{(|M|/2)|M|} = \varepsilon.$$
So $\lim_{x\to c} \frac{1}{g(x)} = \frac{1}{M}$. Applying the product rule (Statement 6) with $f(x)$ and $\frac{1}{g(x)}$ gives $\lim_{x\to c}\frac{f(x)}{g(x)} = \frac{L}{M}$.
