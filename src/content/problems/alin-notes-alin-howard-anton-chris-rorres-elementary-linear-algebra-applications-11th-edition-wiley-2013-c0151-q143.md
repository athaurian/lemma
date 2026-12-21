---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 186 / book p. 172)"
rubric_files: []
has_diagram: false
---

## Problem

29. Let $\mathbf{x} = \mathbf{x}_0 + t\mathbf{v}$ be a line in $\mathbb{R}^n$, and let $T : \mathbb{R}^n \to \mathbb{R}^n$ be a matrix operator on $\mathbb{R}^n$. What kind of geometric object is the image of this line under the operator $T$? Explain your reasoning.

## Hint

Use linearity: $T(\mathbf{x}_0 + t\mathbf{v}) = T\mathbf{x}_0 + tT\mathbf{v}$.

## Solution

Apply $T$:

$$T(\mathbf{x}_0 + t\mathbf{v}) = T\mathbf{x}_0 + tT\mathbf{v}.$$

If $T\mathbf{v} \ne \mathbf{0}$, this is again a line: it passes through $T\mathbf{x}_0$ and is parallel to $T\mathbf{v}$. If $T\mathbf{v} = \mathbf{0}$, the image collapses to the single point $T\mathbf{x}_0$. (A line is mapped to a line or to a point.)
