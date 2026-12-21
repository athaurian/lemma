---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q186.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, let $R^{2}$ have the Euclidean inner product.

(a) Find the orthogonal projection of $\mathbf{u}$ onto the line spanned by the vector $\mathbf{v}$.

(b) Find the component of $\mathbf{u}$ orthogonal to the line spanned by the vector $\mathbf{v}$, and confirm that this component is orthogonal to the line.

**16.** $\mathbf{u} = (2, 3)$, $\mathbf{v} = \left(\frac{5}{13}, \frac{12}{13}\right)$

## Hint

The projection is $\operatorname{proj}_{\mathbf{v}}\mathbf{u} = \frac{\mathbf{u} \cdot \mathbf{v}}{\mathbf{v} \cdot \mathbf{v}}\mathbf{v}$, and the orthogonal component is $\mathbf{u} - \operatorname{proj}_{\mathbf{v}}\mathbf{u}$.

## Solution

Here $\mathbf{u} \cdot \mathbf{v} = \frac{10}{13} + \frac{36}{13} = \frac{46}{13}$ and $\mathbf{v} \cdot \mathbf{v} = \frac{25}{169} + \frac{144}{169} = 1$.

(a) $\operatorname{proj}_{\mathbf{v}}\mathbf{u} = \frac{46}{13}\left(\frac{5}{13}, \frac{12}{13}\right) = \left(\frac{230}{169}, \frac{552}{169}\right)$.

(b) $\mathbf{u} - \operatorname{proj}_{\mathbf{v}}\mathbf{u} = \left(\frac{338 - 230}{169}, \frac{507 - 552}{169}\right) = \left(\frac{108}{169}, -\frac{45}{169}\right)$.

Check: $\left(\frac{108}{169}, -\frac{45}{169}\right) \cdot \left(\frac{5}{13}, \frac{12}{13}\right) = \frac{540 - 540}{2197} = 0$, so the component is orthogonal to the line.
