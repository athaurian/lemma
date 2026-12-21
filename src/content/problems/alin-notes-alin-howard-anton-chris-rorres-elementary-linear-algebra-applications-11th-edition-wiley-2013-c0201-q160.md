---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 160
question_label: "8"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q160.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, find a basis for the given subspace of $\mathbb{R}^4$, and state its dimension.

(a) All vectors of the form $(a, b, c, 0)$.

(b) All vectors of the form $(a, b, c, d)$, where $d = a + b$ and $c = a - b$.

(c) All vectors of the form $(a, b, c, d)$, where $a = b = c = d$.

## Hint

Write each vector as a combination of free parameters.

## Solution

(a) $(a, b, c, 0) = a(1,0,0,0) + b(0,1,0,0) + c(0,0,1,0)$, so a basis is $\{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$ and the dimension is $3$.

(b) $(a, b, a - b, a + b) = a(1,0,1,1) + b(0,1,-1,1)$, so a basis is $\{(1,0,1,1), (0,1,-1,1)\}$ and the dimension is $2$.

(c) $(a, a, a, a) = a(1,1,1,1)$, so a basis is $\{(1,1,1,1)\}$ and the dimension is $1$.
