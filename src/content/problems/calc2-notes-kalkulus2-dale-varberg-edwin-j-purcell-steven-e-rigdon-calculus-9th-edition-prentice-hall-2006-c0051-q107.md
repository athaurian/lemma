---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q107"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.2, Problem Set 1.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps12"
question_number: 17
question_label: "17"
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

Give an $\varepsilon$-$\delta$ proof of the limit fact
$\lim_{x\to 4}\dfrac{\sqrt{2x - 1}}{\sqrt{x - 3}} = \sqrt{7}$.

## Hint

Bound $|f(x) - L|$ by a multiple of $|x - c|$ and choose $\delta$ accordingly. Where a denominator appears, cancel it first or bound it away from $0$.

## Solution

For $x > 3$,
$$\left|\frac{\sqrt{2x - 1}}{\sqrt{x - 3}} - \sqrt{7}\right| = \frac{|(2x - 1) - 7(x - 3)|}{\sqrt{x - 3}\left(\sqrt{2x - 1} + \sqrt{7}\sqrt{x - 3}\right)} = \frac{5|x - 4|}{\sqrt{x - 3}\left(\sqrt{2x - 1} + \sqrt{7}\sqrt{x - 3}\right)}.$$
On $|x - 4| < \tfrac{1}{2}$ the denominator is at least $\sqrt{1/2}\cdot\sqrt{6}$, so given $\varepsilon > 0$ take $\delta = \min\left(\tfrac{1}{2}, \tfrac{\varepsilon\sqrt{3}}{5}\right)$ and the difference is less than $\varepsilon$.
