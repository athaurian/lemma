---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 48
question_label: "14"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q48.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{f} = \cos^2 x$ and $\mathbf{g} = \sin^2 x$. Which of the following lie in the space spanned by $\mathbf{f}$ and $\mathbf{g}$?

(a) $\cos 2x$

(b) $3 + x^2$

(c) $1$

(d) $\sin x$

(e) $0$

## Hint

Every vector in the span has the form $a\cos^2 x + b\sin^2 x = a + (b - a)\sin^2 x$, an even function of $x$.

## Solution

Vectors in the span have the form $a\cos^2 x + b\sin^2 x = a + (b - a)\sin^2 x$.

(a) $\cos 2x = \cos^2 x - \sin^2 x$: yes, with $a = 1$, $b = -1$.

(b) $3 + x^2$: no. A combination $a + (b - a)\sin^2 x$ is bounded and periodic, while $3 + x^2$ is unbounded. Equivalently, matching at $x = 0$ and $x = \pi/2$ forces $a = 3$, $b = 3 + \pi^2/4$, and the result fails at $x = \pi/6$.

(c) $1 = \cos^2 x + \sin^2 x$: yes.

(d) $\sin x$: no. Every combination $a\cos^2 x + b\sin^2 x$ is an even function, while $\sin x$ is odd.

(e) $0$: yes, with $a = b = 0$.
