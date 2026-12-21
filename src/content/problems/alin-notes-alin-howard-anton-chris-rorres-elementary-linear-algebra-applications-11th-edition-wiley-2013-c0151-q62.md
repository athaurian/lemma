---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q62.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

28. (a) What relationship must hold for the point $\mathbf{p} = (a, b, c)$ to be equidistant from the origin and the $xz$-plane? Make sure that the relationship you state is valid for positive and negative values of $a$, $b$, and $c$.

(b) What relationship must hold for the point $\mathbf{p} = (a, b, c)$ to be farther from the origin than from the $xz$-plane? Make sure that the relationship you state is valid for positive and negative values of $a$, $b$, and $c$.

## Hint

The distance from $(a, b, c)$ to the origin is $\sqrt{a^2+b^2+c^2}$ and to the $xz$-plane is $|b|$.

## Solution

(a) Equidistance means $\sqrt{a^2 + b^2 + c^2} = |b|$. Squaring, $a^2 + b^2 + c^2 = b^2$, so $a^2 + c^2 = 0$, which forces $a = 0$ and $c = 0$. Thus the point must lie on the $y$-axis, $\mathbf{p} = (0, b, 0)$, for any sign of $b$.

(b) Farther from the origin than from the $xz$-plane means $\sqrt{a^2 + b^2 + c^2} > |b|$, which squares to $a^2 + c^2 > 0$: at least one of $a$ or $c$ is nonzero. This condition does not involve the signs of $a$ or $c$.
