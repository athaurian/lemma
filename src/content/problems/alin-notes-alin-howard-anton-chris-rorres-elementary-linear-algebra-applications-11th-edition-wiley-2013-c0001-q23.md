---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 24 / book p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if the linear equations
$$x_1 + kx_2 = c \quad \text{and} \quad x_1 + lx_2 = d$$
have the same solution set, then the two equations are identical (i.e., $k = l$ and $c = d$).

## Hint

Each single equation describes a line, hence has infinitely many solutions. If the coefficient vectors were not proportional, the two lines would meet in exactly one point.

## Solution

If $k \neq l$, subtracting the equations gives $(k - l)x_2 = c - d$, so $x_2 = \frac{c-d}{k-l}$ is forced and then $x_1 = c - kx_2$ is forced: the common solution set would be a single point. But the solution set of $x_1 + kx_2 = c$ alone is a line with infinitely many points, a contradiction. Hence $k = l$.

With $k = l$ the equations are $x_1 + kx_2 = c$ and $x_1 + kx_2 = d$. Taking $x_2 = 0$ gives $x_1 = c$ and $x_1 = d$, so the common solution set forces $c = d$.