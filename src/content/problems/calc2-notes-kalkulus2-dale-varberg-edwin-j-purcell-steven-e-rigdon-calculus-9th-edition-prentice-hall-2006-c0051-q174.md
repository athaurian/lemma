---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q174"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.3, Problem Set 1.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps13"
question_number: 51
question_label: "51"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q174.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 82 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

Let $y = \sqrt{x}$ and consider the points $M$, $N$, $O$, and $P$ with coordinates $(1, 0)$, $(0, 1)$, $(0, 0)$, and $(x, y)$ on the graph of $y = \sqrt{x}$, respectively. Calculate
(a) $\lim_{x\to 0}\dfrac{\text{perimeter of } \Delta NOP}{\text{perimeter of } \Delta MOP}$ (b) $\lim_{x\to 0}\dfrac{\text{area of } \Delta NOP}{\text{area of } \Delta MOP}$

## Hint

With $P = (x, \sqrt{x})$: $|OP| = \sqrt{x^2 + x}$, $|NP| = \sqrt{x^2 + (\sqrt{x} - 1)^2}$, $|MP| = \sqrt{(x - 1)^2 + x}$. Both triangles have base on a coordinate axis, so their areas are half the relevant coordinate of $P$.

## Solution

$|ON| = |OM| = 1$ and $|OP| = \sqrt{x^2 + x}$ is common. Also $|NP| = \sqrt{x^2 + (\sqrt{x} - 1)^2}$ and $|MP| = \sqrt{(x - 1)^2 + x}$.

(a) As $x \to 0$, $|NP| \to 1$ and $|MP| \to 1$, so both perimeters tend to $2$ and the ratio tends to $1$.

(b) The area of $\Delta NOP$ is $\frac{1}{2}|ON|\cdot x = \frac{x}{2}$, and the area of $\Delta MOP$ is $\frac{1}{2}|OM|\cdot\sqrt{x} = \frac{\sqrt{x}}{2}$. The ratio is $\sqrt{x} \to 0$.
