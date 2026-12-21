---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 41
question_label: "41"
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

41. Prove part (e) of Theorem 3.5.1. [Hint: Apply part (a) of Theorem 3.5.2 to the result in part (d) of Theorem 3.5.1.]

## Hint

$(\mathbf{u}\times\mathbf{v})\times\mathbf{w} = -\mathbf{w}\times(\mathbf{u}\times\mathbf{v})$ by part (a) of Theorem 3.5.2.

## Solution

By Theorem 3.5.2(a), $(\mathbf{u}\times\mathbf{v})\times\mathbf{w} = -\mathbf{w}\times(\mathbf{u}\times\mathbf{v})$.

Apply Theorem 3.5.1(d) to $\mathbf{w}\times(\mathbf{u}\times\mathbf{v})$:

$$\mathbf{w}\times(\mathbf{u}\times\mathbf{v}) = (\mathbf{w}\cdot\mathbf{v})\mathbf{u} - (\mathbf{w}\cdot\mathbf{u})\mathbf{v}.$$

Hence

$$(\mathbf{u}\times\mathbf{v})\times\mathbf{w} = (\mathbf{u}\cdot\mathbf{w})\mathbf{v} - (\mathbf{v}\cdot\mathbf{w})\mathbf{u},$$

which is Theorem 3.5.1(e).
