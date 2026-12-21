---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 33
question_label: "33"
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

33. Let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be nonzero vectors in 3-space with the same initial point, but such that no two of them are collinear. Prove that

(a) $\mathbf{u}\times(\mathbf{v}\times\mathbf{w})$ lies in the plane determined by $\mathbf{v}$ and $\mathbf{w}$.

(b) $(\mathbf{u}\times\mathbf{v})\times\mathbf{w}$ lies in the plane determined by $\mathbf{u}$ and $\mathbf{v}$.

## Hint

Use parts (d) and (e) of Theorem 3.5.1: $\mathbf{u}\times(\mathbf{v}\times\mathbf{w}) = (\mathbf{u}\cdot\mathbf{w})\mathbf{v} - (\mathbf{u}\cdot\mathbf{v})\mathbf{w}$.

## Solution

(a) By Theorem 3.5.1(d),

$$\mathbf{u}\times(\mathbf{v}\times\mathbf{w}) = (\mathbf{u}\cdot\mathbf{w})\mathbf{v} - (\mathbf{u}\cdot\mathbf{v})\mathbf{w},$$

which is a linear combination of $\mathbf{v}$ and $\mathbf{w}$, hence lies in the plane they determine.

(b) By Theorem 3.5.1(e),

$$(\mathbf{u}\times\mathbf{v})\times\mathbf{w} = (\mathbf{u}\cdot\mathbf{w})\mathbf{v} - (\mathbf{v}\cdot\mathbf{w})\mathbf{u},$$

which is a linear combination of $\mathbf{u}$ and $\mathbf{v}$, hence lies in the plane they determine.
