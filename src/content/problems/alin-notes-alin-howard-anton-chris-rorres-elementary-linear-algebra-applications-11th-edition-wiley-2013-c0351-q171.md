---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q171.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the set of vectors is orthogonal and whether it is orthonormal with respect to the Euclidean inner product on $R^{2}$.

(a) $(0, 1), (2, 0)$

(b) $\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right), \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$

(c) $\left(-\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}\right), \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$

(d) $(0, 0), (0, 1)$

## Hint

A set is orthogonal when every pair of distinct vectors has inner product zero, and orthonormal when in addition every vector has norm $1$. Check both conditions part by part.

## Solution

(a) $\langle(0, 1), (2, 0)\rangle = 0 \cdot 2 + 1 \cdot 0 = 0$, so the set is orthogonal. Its norms are $\|(0, 1)\| = 1$ and $\|(2, 0)\| = 2$, so it is not orthonormal.

(b) $\left\langle\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right), \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)\right\rangle = -\frac{1}{2} + \frac{1}{2} = 0$, so the set is orthogonal. Each vector has norm $\sqrt{\frac{1}{2} + \frac{1}{2}} = 1$, so it is orthonormal.

(c) $\left\langle\left(-\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}\right), \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)\right\rangle = -\frac{1}{2} - \frac{1}{2} = -1 \neq 0$, so the set is not orthogonal, and therefore not orthonormal.

(d) $\langle(0, 0), (0, 1)\rangle = 0$, so the set is orthogonal. But $\|(0, 0)\| = 0$, so it is not orthonormal.
