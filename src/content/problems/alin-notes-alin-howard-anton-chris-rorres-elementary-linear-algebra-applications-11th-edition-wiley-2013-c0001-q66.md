---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q66.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: true
---

## Problem

Find the coefficients $a$, $b$, $c$, and $d$ so that the circle shown in the accompanying figure is given by the equation $ax^2 + ay^2 + bx + cy + d = 0$.

![Circle through the labeled points (-2,7), (-4,5), and (4,-3)](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q66-fig1.svg)

## Hint

Substitute each point. The system is homogeneous in $a$, $b$, $c$, $d$, so expect infinitely many solutions that differ by a common factor.

## Solution

Substituting the three points:
$$\begin{aligned} 53a - 2b + 7c + d &= 0 \\ 41a - 4b + 5c + d &= 0 \\ 25a + 4b - 3c + d &= 0 \end{aligned}$$
Subtracting consecutive equations gives $6a + b + c = 0$ and $2a - b + c = 0$. Subtracting these, $4a + 2b = 0$, so $b = -2a$, then $c = -6a - b = -4a$, and $d = -53a + 2b - 7c = -29a$.

The system is homogeneous with 4 unknowns and rank 3, so it has infinitely many solutions, all proportional. Taking $a = 1$:
$$a = 1, \quad b = -2, \quad c = -4, \quad d = -29,$$
i.e. $x^2 + y^2 - 2x - 4y - 29 = 0$ (any nonzero common multiple also works).