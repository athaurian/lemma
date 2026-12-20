---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q198"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.4, Problem Set 1.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps14"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q198.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 86 / book p. 77)"
rubric_files: []
references:
  - kind: figure
    label: "Figure 5"
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 86
has_diagram: false
---

## Problem

In Figure 5, let $D$ be the area of triangle $ABP$ and $E$ the area of the shaded region.
(a) Guess the value of $\lim_{t\to 0}\dfrac{D}{E}$ by looking at the figure.
(b) Find a formula for $D/E$ in terms of $t$.
(c) Use a calculator to get an accurate estimate of $\lim_{t\to 0}\dfrac{D}{E}$.

## Hint

With $A = (1,0)$, $B = (\cos t, 0)$, $P = (\cos t, \sin t)$: $D = \frac{1}{2}\sin t(1 - \cos t)$, and the shaded region is the circular segment between chord $AP$ and the arc, $E = \frac{1}{2}(t - \sin t)$.

## Solution

(a) The shaded sliver looks about one third of the triangle, so guess $\approx 3$.

(b) $D = \frac{1}{2}(1 - \cos t)\sin t$ and $E = \frac{1}{2}(t - \sin t)$, so
$$\frac{D}{E} = \frac{\sin t(1 - \cos t)}{t - \sin t}.$$

(c) Using the expansions $\sin t(1 - \cos t) = \frac{t^3}{2} - \frac{t^5}{6} + \cdots$ and $t - \sin t = \frac{t^3}{6} - \frac{t^5}{120} + \cdots$, the ratio tends to $\dfrac{1/2}{1/6} = 3$. Evaluating at $t = 0.01$ gives $\approx 2.9991$, at $t = 0.001$ gives $\approx 3.0000$, confirming $\lim_{t\to 0}\dfrac{D}{E} = 3$.
