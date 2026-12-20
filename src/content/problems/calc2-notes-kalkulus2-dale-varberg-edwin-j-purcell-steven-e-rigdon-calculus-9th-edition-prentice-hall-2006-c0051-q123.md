---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q123"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.2, Problem Set 1.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps12"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q123.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 76 / book p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose we wish to give an $\varepsilon$-$\delta$ proof that
$$\lim_{x\to 3}\frac{x + 6}{x^4 - 4x^3 + x^2 + x + 6} = -1.$$
We begin by writing $\dfrac{x + 6}{x^4 - 4x^3 + x^2 + x + 6} + 1$ in the form $(x - 3)g(x)$.
(a) Determine $g(x)$.
(b) Could we choose $\delta = \min(1, \varepsilon/n)$ for some $n$? Explain.
(c) If we choose $\delta = \min\left(\frac{1}{4}, \frac{\varepsilon}{m}\right)$, what is the smallest integer $m$ that we could use?

## Hint

Combine the two fractions over the common denominator. For (b) and (c) ask where $g$ is bounded: the denominator of $g$ is the denominator of the original fraction, and it has a zero inside $(2, 4)$ but none on $[2.75, 3.25]$.

## Solution

(a) With $D(x) = x^4 - 4x^3 + x^2 + x + 6$,
$$\frac{x + 6}{D(x)} + 1 = \frac{x + 6 + D(x)}{D(x)} = \frac{x^4 - 4x^3 + x^2 + 2x + 12}{D(x)} = \frac{(x - 3)(x^3 - x^2 - 2x - 4)}{D(x)},$$
so $g(x) = \dfrac{x^3 - x^2 - 2x - 4}{x^4 - 4x^3 + x^2 + x + 6}$.

(b) No. On $|x - 3| < 1$, that is on $(2, 4)$, the denominator $D(x)$ has a zero at $x \approx 3.4903$ (it changes sign between $3.4$ and $3.5$), so $g$ is unbounded there and no constant $n$ bounds $|g|$.

(c) On $[2.75, 3.25]$ the denominator has no zero and the maximum of $|g|$ is about $2.236$. Since $|f(x) + 1| = |x - 3||g(x)| \le \delta \cdot m \le \varepsilon$, the smallest integer that works is $m = 3$.
