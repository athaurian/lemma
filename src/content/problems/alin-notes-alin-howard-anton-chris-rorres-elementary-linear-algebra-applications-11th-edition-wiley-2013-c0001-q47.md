---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q47.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the given linear system by any method.

$$\begin{aligned} 2x + 2y + 4z &= 0 \\ w - y - 3z &= 0 \\ 2w + 3x + y + z &= 0 \\ -2w + x + 3y - 2z &= 0 \end{aligned}$$

## Hint

The second equation gives $w$ in terms of $y$ and $z$. Substitute it everywhere and see whether $z$ is forced.

## Solution

From $w - y - 3z = 0$ we get $w = y + 3z$, and the first equation gives $x = -y - 2z$. Substituting into the third:
$$2(y + 3z) + 3(-y - 2z) + y + z = z = 0.$$
So $z = 0$, hence $w = y$ and $x = -y$. The fourth equation becomes $-2y + (-y) + 3y - 0 = 0$, which holds automatically. With $y = t$:
$$x = -t, \quad y = t, \quad z = 0, \quad w = t.$$