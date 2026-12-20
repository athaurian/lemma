---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q261
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 61
question_label: '61'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 115 / book p. 106)"
references:
- kind: figure
  label: "Figure 10"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 115
  excerpt: "Consider the function $y = f(x)$, whose graph is sketched in Figure 10."
has_diagram: false
---

## Problem

Consider the function $y = f(x)$, whose graph is sketched in Figure 10.

(a) Estimate $f(2)$, $f'(2)$, $f(0.5)$, and $f'(0.5)$.
(b) Estimate the average rate of change in $f$ on the interval $0.5 \le x \le 2.5$.
(c) Where on the interval $-1 < x < 7$ does $\lim_{u \to x} f(u)$ fail to exist?
(d) Where on the interval $-1 < x < 7$ does $f$ fail to be continuous?
(e) Where on the interval $-1 < x < 7$ does $f$ fail to have a derivative?
(f) Where on the interval $-1 < x < 7$ is $f'(x) = 0$?
(g) Where on the interval $-1 < x < 7$ is $f'(x) = 1$?

## Hint

Read function values from heights and derivative values from slopes, and remember that a jump breaks continuity while a corner breaks differentiability.

## Solution

From Figure 10, the graph consists of an arch from $(-1,1)$ through $(0,2)$ to $(1,1)$, a larger arch from $(1,1)$ through an open circle at $(3,3)$ down to an open circle at $(5,1)$, filled dots at $(3,2)$ and $(5,2)$, and a line segment from $(5,2)$ to $(7,4)$.

(a) At $x = 2$ the middle arch is at height about $2.5$ with slope about $1$. At $x = 0.5$ the first arch is at height about $1.9$, and its slope there is about $-0.6$. So $f(2) \approx 2.5$, $f'(2) \approx 1$, $f(0.5) \approx 1.9$, $f'(0.5) \approx -0.6$.

(b) The average rate of change is $\dfrac{f(2.5) - f(0.5)}{2.5 - 0.5} \approx \dfrac{2.9 - 1.9}{2} \approx 0.5$.

(c) The two-sided limit fails only at $x = 5$, where $f(u) \to 1$ from the left but $f(u) \to 2$ from the right. At $x = 3$ the limit exists and equals $3$, even though $f(3) = 2$.

(d) $f$ is discontinuous at $x = 3$, because $f(3) = 2$ differs from the limit $3$, and at $x = 5$, where the limit does not exist.

(e) $f'$ fails to exist at $x = 1$, where the graph has a corner between the two arches, and at $x = 3$ and $x = 5$, where $f$ is discontinuous.

(f) $f'(x) = 0$ only at $x = 0$, the peak of the first arch. The middle arch peaks at $x = 3$, but there $f$ is not differentiable, and the segment on $(5,7)$ has slope $1$.

(g) $f'(x) = 1$ for every $x$ in $(5,7)$, since that segment has slope $1$. It also equals $1$ near $x = 2$ on the rising side of the middle arch, where the tangent is parallel to that segment.
