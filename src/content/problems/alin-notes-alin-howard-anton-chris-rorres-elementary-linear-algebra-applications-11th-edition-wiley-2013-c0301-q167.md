---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q167"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 339 / book p. 325)"
rubric_files: []
has_diagram: false
---

## Problem

33. Prove that if $\mathbf{u}$ and $\mathbf{v}$ are vectors in $C^n$, then

$$\mathbf{u}\cdot\mathbf{v} = \frac{1}{4}\|\mathbf{u} + \mathbf{v}\|^2 - \frac{1}{4}\|\mathbf{u} - \mathbf{v}\|^2 + \frac{i}{4}\|\mathbf{u} + i\mathbf{v}\|^2 - \frac{i}{4}\|\mathbf{u} - i\mathbf{v}\|^2.$$

## Hint

Expand each norm as $\|\mathbf{x}\|^2 = \mathbf{x}\cdot\mathbf{x}$ and use parts (b), (c), and (d) of Theorem 5.3.3, remembering that $\mathbf{v}\cdot\mathbf{u} = \overline{\mathbf{u}\cdot\mathbf{v}}$.

## Solution

By Theorem 5.3.3,

$$\|\mathbf{u} + \mathbf{v}\|^2 = (\mathbf{u} + \mathbf{v})\cdot(\mathbf{u} + \mathbf{v}) = \mathbf{u}\cdot\mathbf{u} + \mathbf{u}\cdot\mathbf{v} + \mathbf{v}\cdot\mathbf{u} + \mathbf{v}\cdot\mathbf{v},$$

$$\|\mathbf{u} - \mathbf{v}\|^2 = (\mathbf{u} - \mathbf{v})\cdot(\mathbf{u} - \mathbf{v}) = \mathbf{u}\cdot\mathbf{u} - \mathbf{u}\cdot\mathbf{v} - \mathbf{v}\cdot\mathbf{u} + \mathbf{v}\cdot\mathbf{v},$$

so

$$\|\mathbf{u} + \mathbf{v}\|^2 - \|\mathbf{u} - \mathbf{v}\|^2 = 2\mathbf{u}\cdot\mathbf{v} + 2\mathbf{v}\cdot\mathbf{u}.$$

Similarly, using $\mathbf{u}\cdot(i\mathbf{v}) = -i\,(\mathbf{u}\cdot\mathbf{v})$ and $(i\mathbf{v})\cdot\mathbf{u} = i\,(\mathbf{v}\cdot\mathbf{u})$,

$$\|\mathbf{u} + i\mathbf{v}\|^2 = \mathbf{u}\cdot\mathbf{u} - i\,(\mathbf{u}\cdot\mathbf{v}) + i\,(\mathbf{v}\cdot\mathbf{u}) + \mathbf{v}\cdot\mathbf{v},$$

$$\|\mathbf{u} - i\mathbf{v}\|^2 = \mathbf{u}\cdot\mathbf{u} + i\,(\mathbf{u}\cdot\mathbf{v}) - i\,(\mathbf{v}\cdot\mathbf{u}) + \mathbf{v}\cdot\mathbf{v},$$

so

$$\|\mathbf{u} + i\mathbf{v}\|^2 - \|\mathbf{u} - i\mathbf{v}\|^2 = -2i\,(\mathbf{u}\cdot\mathbf{v}) + 2i\,(\mathbf{v}\cdot\mathbf{u}).$$

Combining the two identities,

$$\frac{1}{4}\left(2\mathbf{u}\cdot\mathbf{v} + 2\mathbf{v}\cdot\mathbf{u}\right) + \frac{i}{4}\left(-2i\,(\mathbf{u}\cdot\mathbf{v}) + 2i\,(\mathbf{v}\cdot\mathbf{u})\right) = \frac{1}{2}(\mathbf{u}\cdot\mathbf{v} + \mathbf{v}\cdot\mathbf{u}) + \frac{1}{2}(\mathbf{u}\cdot\mathbf{v} - \mathbf{v}\cdot\mathbf{u}) = \mathbf{u}\cdot\mathbf{v}.$$
