---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q283"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q283.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

For $\Phi(u) = \frac{u + u^{2}}{\sqrt{u}}$, find each value. ($\Phi$ is the uppercase Greek letter phi.)

- (a) $\Phi(1)$
- (b) $\Phi(-t)$
- (c) $\Phi\left(\frac{1}{2}\right)$
- (d) $\Phi(u + 1)$
- (e) $\Phi(x^{2})$
- (f) $\Phi(x^{2} + x)$

## Hint

First simplify $\Phi(u) = \frac{u(1 + u)}{\sqrt{u}} = \sqrt{u}(1 + u)$ for $u > 0$, then substitute.

## Solution

Since $\sqrt{u}$ in the denominator requires $u > 0$, $\Phi(u) = \frac{u(1 + u)}{\sqrt{u}} = \sqrt{u}(1 + u)$.

- $\Phi(1) = \sqrt{1}(1 + 1) = 2$
- $\Phi(-t) = \frac{-t + t^{2}}{\sqrt{-t}} = \frac{t^{2} - t}{\sqrt{-t}}$, defined only for $t < 0$
- $\Phi\left(\frac{1}{2}\right) = \frac{\frac{1}{2} + \frac{1}{4}}{\sqrt{\frac{1}{2}}} = \frac{\frac{3}{4}}{\frac{\sqrt{2}}{2}} = \frac{3}{2\sqrt{2}} = \frac{3\sqrt{2}}{4}$
- $\Phi(u + 1) = \frac{(u + 1) + (u + 1)^{2}}{\sqrt{u + 1}} = \frac{(u + 1)(u + 2)}{\sqrt{u + 1}} = (u + 2)\sqrt{u + 1}$
- $\Phi(x^{2}) = \frac{x^{2} + x^{4}}{\sqrt{x^{2}}} = \frac{x^{2}(1 + x^{2})}{|x|} = |x|(1 + x^{2})$, for $x \neq 0$
- $\Phi(x^{2} + x) = \frac{(x^{2} + x) + (x^{2} + x)^{2}}{\sqrt{x^{2} + x}} = \frac{(x^{2} + x)(1 + x + x^{2})}{\sqrt{x^{2} + x}} = (1 + x + x^{2})\sqrt{x^{2} + x}$
