---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q172.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the set of vectors is orthogonal and whether it is orthonormal with respect to the Euclidean inner product on $R^{3}$.

(a) $\left(\frac{1}{\sqrt{2}}, 0, \frac{1}{\sqrt{2}}\right), \left(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, -\frac{1}{\sqrt{3}}\right), \left(-\frac{1}{\sqrt{2}}, 0, \frac{1}{\sqrt{2}}\right)$

(b) $\left(\frac{2}{3}, -\frac{2}{3}, \frac{1}{3}\right), \left(\frac{2}{3}, \frac{1}{3}, -\frac{2}{3}\right), \left(\frac{1}{3}, \frac{2}{3}, \frac{2}{3}\right)$

(c) $(1, 0, 0), \left(0, \frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right), (0, 0, 1)$

(d) $\left(\frac{1}{\sqrt{6}}, \frac{1}{\sqrt{6}}, -\frac{2}{\sqrt{6}}\right), \left(\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}, 0\right)$

## Hint

Compute all pairwise inner products and all norms. A single nonzero inner product rules out orthogonality, and a single norm different from $1$ rules out orthonormality.

## Solution

(a) The first two vectors have inner product $\frac{1}{\sqrt{6}} + 0 - \frac{1}{\sqrt{6}} = 0$, and the first and third have inner product $-\frac{1}{2} + 0 + \frac{1}{2} = 0$. However,
$$\left\langle\left(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, -\frac{1}{\sqrt{3}}\right), \left(-\frac{1}{\sqrt{2}}, 0, \frac{1}{\sqrt{2}}\right)\right\rangle = -\frac{1}{\sqrt{6}} + 0 - \frac{1}{\sqrt{6}} = -\frac{2}{\sqrt{6}} \neq 0,$$
so the set is not orthogonal, and hence not orthonormal. Each vector does have norm $1$.

(b) Every vector has norm $\sqrt{\frac{4+4+1}{9}} = 1$, and the three pairwise inner products are
$$\frac{4}{9} - \frac{2}{9} - \frac{2}{9} = 0, \qquad \frac{2}{9} - \frac{4}{9} + \frac{2}{9} = 0, \qquad \frac{2}{9} + \frac{2}{9} - \frac{4}{9} = 0.$$
The set is orthogonal and orthonormal.

(c) The inner product of the second and third vectors is $\frac{1}{\sqrt{2}} \neq 0$, so the set is not orthogonal, and therefore not orthonormal. All three vectors have norm $1$.

(d) The inner product is $\frac{1}{\sqrt{12}} - \frac{1}{\sqrt{12}} + 0 = 0$, and both vectors have norm $1$. The set is orthogonal and orthonormal.
