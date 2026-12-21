---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q203"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q203.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, find vector and parametric equations for the line or plane in question.

14. The line in $\mathbb{R}^3$ that contains the point $P(-1, 6, 0)$ and is orthogonal to the plane $4x - z = 5$.

## Hint

A line orthogonal to a plane has the plane's normal as direction.

## Solution

The normal of the plane is $(4, 0, -1)$, so

$$(x, y, z) = (-1, 6, 0) + t(4, 0, -1),$$

that is, $x = -1 + 4t$, $y = 6$, $z = -t$.
