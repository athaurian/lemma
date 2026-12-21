---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q185.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, let $R^{2}$ have the Euclidean inner product.

(a) Find the orthogonal projection of $\mathbf{u}$ onto the line spanned by the vector $\mathbf{v}$.

(b) Find the component of $\mathbf{u}$ orthogonal to the line spanned by the vector $\mathbf{v}$, and confirm that this component is orthogonal to the line.

**15.** $\mathbf{u} = (-1, 6)$, $\mathbf{v} = \left(\frac{3}{5}, \frac{4}{5}\right)$

## Hint

The projection is $\operatorname{proj}_{\mathbf{v}}\mathbf{u} = \frac{\mathbf{u} \cdot \mathbf{v}}{\mathbf{v} \cdot \mathbf{v}}\mathbf{v}$, and the orthogonal component is $\mathbf{u} - \operatorname{proj}_{\mathbf{v}}\mathbf{u}$.

## Solution

Here $\mathbf{u} \cdot \mathbf{v} = -\frac{3}{5} + \frac{24}{5} = \frac{21}{5}$ and $\mathbf{v} \cdot \mathbf{v} = \frac{9}{25} + \frac{16}{25} = 1$.

(a) $\operatorname{proj}_{\mathbf{v}}\mathbf{u} = \frac{21}{5}\left(\frac{3}{5}, \frac{4}{5}\right) = \left(\frac{63}{25}, \frac{84}{25}\right)$.

(b) $\mathbf{u} - \operatorname{proj}_{\mathbf{v}}\mathbf{u} = \left(-1 - \frac{63}{25}, 6 - \frac{84}{25}\right) = \left(-\frac{88}{25}, \frac{66}{25}\right)$.

Check: $\left(-\frac{88}{25}, \frac{66}{25}\right) \cdot \left(\frac{3}{5}, \frac{4}{5}\right) = \frac{-264 + 264}{125} = 0$, so the component is orthogonal to the line.
