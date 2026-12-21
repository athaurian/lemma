---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 177 / book p. 163)"
rubric_files: []
has_diagram: false
---

## Problem

35. Show that the work performed by a constant force (not necessarily in the direction of motion) can be expressed as

$$W = \pm\lVert\overrightarrow{PQ}\rVert\,\lVert\operatorname{proj}_{\overrightarrow{PQ}}\mathbf{F}\rVert$$

and explain when the $+$ sign should be used and when the $-$ sign should be used.

## Hint

Use $W = \mathbf{F}\cdot\overrightarrow{PQ} = \lVert\mathbf{F}\rVert\lVert\overrightarrow{PQ}\rVert\cos\theta$ and the formula for the norm of a projection.

## Solution

Let $\mathbf{d} = \overrightarrow{PQ}$ and let $\theta$ be the angle between $\mathbf{F}$ and $\mathbf{d}$. Then

$$W = \mathbf{F}\cdot\mathbf{d} = \lVert\mathbf{F}\rVert\,\lVert\mathbf{d}\rVert\cos\theta.$$

Also $\lVert\operatorname{proj}_{\mathbf{d}}\mathbf{F}\rVert = \dfrac{|\mathbf{F}\cdot\mathbf{d}|}{\lVert\mathbf{d}\rVert} = \lVert\mathbf{F}\rVert|\cos\theta|$. Hence

$$W = \lVert\mathbf{d}\rVert\,\lVert\operatorname{proj}_{\mathbf{d}}\mathbf{F}\rVert\operatorname{sign}(\cos\theta) = \pm\lVert\overrightarrow{PQ}\rVert\,\lVert\operatorname{proj}_{\overrightarrow{PQ}}\mathbf{F}\rVert.$$

Use the $+$ sign when $\cos\theta > 0$, that is, when the force makes an acute angle with the displacement (the force helps the motion), and the $-$ sign when $\cos\theta < 0$, when the force opposes the motion. When $\theta = 90^\circ$ the work is zero.
