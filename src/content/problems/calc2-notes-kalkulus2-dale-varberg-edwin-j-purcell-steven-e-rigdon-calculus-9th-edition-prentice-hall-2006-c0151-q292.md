---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q292
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 41
question_label: '41'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Sketch a graph of a function with the given properties. If it is impossible to graph such a function, then indicate this and justify your answer.

$$f \text{ has domain } [0, 6], \text{ but is not necessarily continuous, and has three local maxima and no local minimum on } (0, 6).$$

## Hint

Use isolated spikes on top of a strictly increasing function: a spike is a local maximum, while strict increase prevents any local minimum.

## Solution

**Possible**, because $f$ need not be continuous. Take $f(x) = x$ except at three points, say $x = 1, 3, 5$, where $f = 10$:

$$f(x) = \begin{cases} 10, & x \in \{1, 3, 5\}, \\ x, & \text{otherwise}. \end{cases}$$

Near $x = 1$: $f(1) = 10 > f(x)$ for all nearby $x \ne 1$, so $x = 1$ is a local maximum; same for $3$ and $5$. On the other hand, away from the spikes $f$ is strictly increasing, so every other point has a neighborhood on which $f$ is larger to the right and smaller to the left: no local minimum exists anywhere in $(0,6)$.

Sketch: the line $y = x$ with three isolated dots (jumps) at height $10$ above $x = 1, 3, 5$.
