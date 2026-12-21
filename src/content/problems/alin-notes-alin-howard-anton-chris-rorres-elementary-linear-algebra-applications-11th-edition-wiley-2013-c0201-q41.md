---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 41
question_label: "7"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

Which of the following are linear combinations of $\mathbf{u} = (0, -2, 2)$ and $\mathbf{v} = (1, 3, -1)$?

(a) $(2, 2, 2)$

(b) $(0, 4, 5)$

(c) $(0, 0, 0)$

## Hint

A linear combination is $s\mathbf{u} + t\mathbf{v} = (t, -2s + 3t, 2s - t)$. Solve for $s$ and $t$.

## Solution

A linear combination has the form
$$s\mathbf{u} + t\mathbf{v} = s(0, -2, 2) + t(1, 3, -1) = (t, -2s + 3t, 2s - t).$$

(a) $(2, 2, 2)$: from $t = 2$ and $-2s + 6 = 2$ we get $s = 2$, and then $2s - t = 4 - 2 = 2$. So $2\mathbf{u} + 2\mathbf{v}$ works.

(b) $(0, 4, 5)$: $t = 0$ forces $-2s = 4$, so $s = -2$, but then $2s - t = -4 \neq 5$. Not a linear combination.

(c) $(0, 0, 0)$: $0\mathbf{u} + 0\mathbf{v}$ works.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 7. (a), (c)
