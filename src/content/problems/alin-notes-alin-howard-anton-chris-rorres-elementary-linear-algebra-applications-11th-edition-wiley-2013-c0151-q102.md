---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q102.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 177 / book p. 163)"
rubric_files: []
has_diagram: false
---

## Problem

30. (a) Show that $\mathbf{v} = (a, b)$ and $\mathbf{w} = (-b, a)$ are orthogonal vectors.

(b) Use the result in part (a) to find two vectors that are orthogonal to $\mathbf{v} = (2, -3)$.

(c) Find two unit vectors that are orthogonal to $\mathbf{v} = (-3, 4)$.

## Hint

Swap the components and change one sign; for unit vectors divide by the length.

## Solution

(a) $\mathbf{v}\cdot\mathbf{w} = a(-b) + ba = -ab + ab = 0$, so they are orthogonal.

(b) With $a = 2$, $b = -3$: $\mathbf{w} = (3, 2)$. Any scalar multiple works, so for example $(3, 2)$ and $(-3, -2)$.

(c) With $a = -3$, $b = 4$: $\mathbf{w} = (-4, -3)$. Its norm is 5, so the two unit vectors are $\pm\tfrac{1}{5}(-4, -3) = \pm\left(-\tfrac{4}{5}, -\tfrac{3}{5}\right)$.
