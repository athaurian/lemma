---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q135.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

21. (a) The equation $x + y + z = 1$ can be viewed as a linear system of one equation in three unknowns. Express a general solution of this equation as a particular solution plus a general solution of the associated homogeneous equation.

(b) Give a geometric interpretation of the result in part (a).

## Hint

Find one solution of $x + y + z = 1$, then add the general solution of $x + y + z = 0$.

## Solution

(a) A particular solution is $(1, 0, 0)$. The homogeneous equation $x + y + z = 0$ has general solution $s(-1, 1, 0) + t(-1, 0, 1)$. Hence

$$(x, y, z) = (1, 0, 0) + s(-1, 1, 0) + t(-1, 0, 1).$$

(b) The solution set is the plane $x + y + z = 1$: the plane through $(1, 0, 0)$ parallel to the plane $x + y + z = 0$ (which passes through the origin).
