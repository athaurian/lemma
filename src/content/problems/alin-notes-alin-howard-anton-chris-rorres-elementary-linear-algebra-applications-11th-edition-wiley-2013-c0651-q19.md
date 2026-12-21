---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 664 / book p. 650)"
rubric_files: []
---

## Problem

Show that for the mapping $T:S\to S$ defined by $T(x,y)=\left(x+\frac{5}{12},\, y\right) \bmod 1$, every point in $S$ is a periodic point. Why does this show that the mapping is not chaotic?

## Hint

Compute $T^{12}$. A periodic orbit is finite, so it cannot be dense in $S$.

## Solution

Iterating the map gives
$$T^{n}(x,y)=\left(x+\frac{5n}{12},\, y\right) \bmod 1.$$
For $n=12$,
$$T^{12}(x,y)=\left(x+5,\, y\right) \bmod 1=(x,y),$$
so every point returns to itself after at most 12 iterations and is periodic (the period divides 12).

This shows the mapping is not chaotic because Definition 1 of chaos requires a point whose iterates are dense in $S$. Every orbit of $T$ is finite (at most 12 distinct points), while $S$ is infinite, so no orbit can be dense in $S$. The condition fails.
