---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q254"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.5, Problem Set 1.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps15"
question_number: 56
question_label: "56"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q254.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 91 / book p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

Einstein's Special Theory of Relativity says that the mass $m(v)$ of an object is related to its velocity $v$ by
$$m(v) = \frac{m_0}{\sqrt{1 - v^2/c^2}}.$$
Here $m_0$ is the rest mass and $c$ is the velocity of light. What is $\lim_{v\to c^-} m(v)$?

## Hint

As $v\to c^-$ the denominator $\sqrt{1 - v^2/c^2} \to 0^+$.

## Solution

As $v\to c^-$, $1 - v^2/c^2 \to 0^+$, so $\sqrt{1 - v^2/c^2} \to 0^+$ and $m(v) \to +\infty$: the mass grows without bound as the velocity approaches the speed of light.
