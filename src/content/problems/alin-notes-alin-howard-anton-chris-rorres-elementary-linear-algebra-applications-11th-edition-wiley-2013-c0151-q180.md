---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q180"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

35. Prove: If $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$, and $\mathbf{d}$ lie in the same plane, then $(\mathbf{a}\times\mathbf{b})\times(\mathbf{c}\times\mathbf{d}) = \mathbf{0}$.

## Hint

If all four vectors lie in one plane, what can you say about the directions of $\mathbf{a}\times\mathbf{b}$ and $\mathbf{c}\times\mathbf{d}$?

## Solution

If the four vectors lie in a plane $W$, then both $\mathbf{a}\times\mathbf{b}$ and $\mathbf{c}\times\mathbf{d}$ are orthogonal to $W$ (or zero), hence they are parallel (both along the normal direction of $W$). The cross product of two parallel vectors is zero, so

$$(\mathbf{a}\times\mathbf{b})\times(\mathbf{c}\times\mathbf{d}) = \mathbf{0}.$$

(If $\mathbf{a}$ and $\mathbf{b}$ are parallel, or $\mathbf{c}$ and $\mathbf{d}$ are, the first factor or the second is already $\mathbf{0}$.)
