---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 39
question_label: "5"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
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

Which of the following are subspaces of $\mathbb{R}^\infty$?

(a) All sequences $\mathbf{v}$ in $\mathbb{R}^\infty$ of the form $\mathbf{v} = (v, 0, v, 0, v, 0, \ldots)$.

(b) All sequences $\mathbf{v}$ in $\mathbb{R}^\infty$ of the form $\mathbf{v} = (v, 1, v, 1, v, 1, \ldots)$.

(c) All sequences $\mathbf{v}$ in $\mathbb{R}^\infty$ of the form $\mathbf{v} = (v, 2v, 4v, 8v, 16v, \ldots)$.

(d) All sequences in $\mathbb{R}^\infty$ whose components are 0 from some point on.

## Hint

Check the zero sequence and closure under addition and scalar multiplication.

## Solution

(a) Subspace. The sum of $(v, 0, v, 0, \ldots)$ and $(v', 0, v', 0, \ldots)$ is $\big((v + v'), 0, (v + v'), 0, \ldots\big)$, and scalar multiples keep the same alternating pattern.

(b) Not a subspace. The zero sequence is not of this form, since its second component is $0$, not $1$. Also $2(v, 1, v, 1, \ldots) = (2v, 2, 2v, 2, \ldots)$ has second component $2$.

(c) Subspace. These are the geometric sequences $\mathbf{v} = (v, 2v, 4v, \ldots)$, and the sum or scalar multiple of two geometric sequences with the same ratio is again of that form.

(d) Subspace. If $\mathbf{v}$ is zero from index $N$ on and $\mathbf{w}$ is zero from index $M$ on, then $\mathbf{v} + \mathbf{w}$ is zero from index $\max(N, M)$ on. The same index works for $k\mathbf{v}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 5. (a), (c), (d)
