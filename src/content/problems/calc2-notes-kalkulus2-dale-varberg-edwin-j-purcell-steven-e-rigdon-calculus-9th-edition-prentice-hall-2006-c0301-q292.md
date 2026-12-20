---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q292"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Prove the following statements.

(a) Since $1/t < 1/\sqrt{t}$ for $t > 1$, $\ln x < 2(\sqrt{x} - 1)$ for $x > 1$.

(b) $\lim\limits_{x \to \infty} \frac{\ln x}{x} = 0$.

## Hint

For (a), integrate both sides of the inequality from $1$ to $x$. For (b), squeeze using (a).

## Solution

(a) For $t > 1$, $\sqrt{t} > 1$, so $\frac{1}{t} = \frac{1}{\sqrt{t}} \cdot \frac{1}{\sqrt{t}} < \frac{1}{\sqrt{t}}$. Integrating from $1$ to $x > 1$:
$$\ln x = \int_1^x \frac{dt}{t} < \int_1^x t^{-1/2}\,dt = \left[2\sqrt{t}\right]_1^x = 2\sqrt{x} - 2 = 2(\sqrt{x} - 1).$$

(b) For $x > 0$, $\ln x < 2(\sqrt{x} - 1)$ by (a) (for $0 < x \le 1$ the inequality still holds, since $\ln x \le 0 \le 2(\sqrt{x} - 1)$). Hence for $x > 1$,
$$0 < \frac{\ln x}{x} < \frac{2(\sqrt{x} - 1)}{x} = \frac{2}{\sqrt{x}} - \frac{2}{x}.$$
As $x \to \infty$, $\frac{2}{\sqrt{x}} - \frac{2}{x} \to 0$, so by the squeeze theorem
$$\lim_{x \to \infty}\frac{\ln x}{x} = 0.$$
