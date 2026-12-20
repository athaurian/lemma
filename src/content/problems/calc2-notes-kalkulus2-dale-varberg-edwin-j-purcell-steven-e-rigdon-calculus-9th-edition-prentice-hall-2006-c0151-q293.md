---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q293
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 42
question_label: '42'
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

$$f \text{ has domain } [0, 6], \text{ but is not necessarily continuous, and has two local maxima and no local minimum on } (0, 6).$$

## Hint

Same idea as the previous problem, with two spikes.

## Solution

**Possible**, because $f$ need not be continuous. For example

$$f(x) = \begin{cases} 10, & x \in \{2, 4\}, \\ x, & \text{otherwise}. \end{cases}$$

Near $x = 2$ and $x = 4$ the isolated spikes make those points local maxima (each is strictly larger than all nearby values). Everywhere else $f$ is strictly increasing, so no point of $(0,6)$ can be a local minimum: a point on the increasing part has larger values just to the right and smaller just to the left in any small neighborhood.

Sketch: the rising line $y = x$ with two isolated dots at height $10$, above $x = 2$ and $x = 4$.

(With continuity required this would be impossible: between two local maxima of a continuous function there must be a local minimum.)
