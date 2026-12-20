---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q144"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 5
question_label: "5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-8, give the converse and the contrapositive of the given statement. Which, among the original statement, its converse, and its contrapositive, are always true?

If $f$ is right continuous at $c$, then $f$ is continuous at $c$.

## Hint

A jump discontinuity can still be right continuous.

## Solution

With $P$: $f$ is right continuous at $c$ and $Q$: $f$ is continuous at $c$:

- Converse ($Q \Rightarrow P$): if $f$ is continuous at $c$, then $f$ is right continuous at $c$.
- Contrapositive ($\neg Q \Rightarrow \neg P$): if $f$ is not continuous at $c$, then $f$ is not right continuous at $c$.

The original fails for the step function $f(x) = 0$ for $x < 0$ and $f(x) = 1$ for $x \ge 0$ at $c = 0$: it is right continuous but not continuous. Its contrapositive fails for the same function.

The converse is true, since continuity gives both one-sided limits.

So only the converse is always true.
