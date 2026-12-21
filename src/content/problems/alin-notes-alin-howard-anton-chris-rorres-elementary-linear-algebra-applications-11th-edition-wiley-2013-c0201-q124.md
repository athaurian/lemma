---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 124
question_label: "10"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q124.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 219)"
rubric_files: []
has_diagram: false
---

## Problem

Let $V$ be the space spanned by $\mathbf{v}_1 = \cos^2 x$, $\mathbf{v}_2 = \sin^2 x$, $\mathbf{v}_3 = \cos 2x$.

(a) Show that $S = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is not a basis for $V$.

(b) Find a basis for $V$.

## Hint

Use the identity $\cos 2x = \cos^2 x - \sin^2 x$.

## Solution

(a) Since $\cos 2x = \cos^2 x - \sin^2 x$, that is $\mathbf{v}_3 = \mathbf{v}_1 - \mathbf{v}_2$, the set is linearly dependent and cannot be a basis.

(b) $\{\cos^2 x, \sin^2 x\}$ is a basis for $V$. It spans $V$ because $\mathbf{v}_3 = \mathbf{v}_1 - \mathbf{v}_2$, and it is linearly independent because $a\cos^2 x + b\sin^2 x = 0$ for all $x$ forces $a = b = 0$ (evaluate at $x = 0$ and $x = \pi/2$).
