---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q334"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 65
question_label: "65"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q334.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 99 / book p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

The gravitational force exerted by the earth on an object having mass $m$ that is a distance $r$ from the center of the earth is
$$g(r) = \begin{cases} \dfrac{GMmr}{R^3} & \text{if } r < R \\ \dfrac{GMm}{r^2} & \text{if } r \ge R \end{cases}$$
Here $G$ is the gravitational constant, $M$ is the mass of the earth, and $R$ is the earth's radius. Is $g$ a continuous function of $r$?

## Hint

Check the one-sided limits at $r = R$, the only place where the formula changes.

## Solution

Both pieces are continuous where defined, so only $r = R$ needs checking:
$$\lim_{r\to R^-}\frac{GMmr}{R^3} = \frac{GMm}{R^2} = \lim_{r\to R^+}\frac{GMm}{r^2} = g(R).$$
So $g$ is continuous at $R$, and hence continuous for all $r > 0$.
