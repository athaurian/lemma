---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q138.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3–4, show that $\mathbf{u}$, $\mathbf{v}$, and $k$ satisfy Theorem 5.3.1.

4. $\mathbf{u} = (6,\ 1 + 4i,\ 6 - 2i)$, $\mathbf{v} = (4,\ 3 + 2i,\ i - 3)$, $k = -i$

## Hint

Theorem 5.3.1 lists $\overline{\overline{\mathbf{u}}} = \mathbf{u}$, $\overline{k\mathbf{u}} = \overline{k}\,\overline{\mathbf{u}}$, $\overline{\mathbf{u} + \mathbf{v}} = \overline{\mathbf{u}} + \overline{\mathbf{v}}$, and $\overline{\mathbf{u} - \mathbf{v}} = \overline{\mathbf{u}} - \overline{\mathbf{v}}$. Compute both sides of each identity componentwise.

## Solution

The conjugates are

$$\overline{\mathbf{u}} = (6,\ 1 - 4i,\ 6 + 2i), \qquad \overline{\mathbf{v}} = (4,\ 3 - 2i,\ -3 - i), \qquad \overline{k} = i.$$

(a) $\overline{\overline{\mathbf{u}}} = \overline{(6,\ 1 - 4i,\ 6 + 2i)} = (6,\ 1 + 4i,\ 6 - 2i) = \mathbf{u}$.

(b) $k\mathbf{u} = -i(6,\ 1 + 4i,\ 6 - 2i) = (-6i,\ 4 - i,\ -2 - 6i)$, so $\overline{k\mathbf{u}} = (6i,\ 4 + i,\ -2 + 6i)$. On the other side,

$$\overline{k}\,\overline{\mathbf{u}} = i(6,\ 1 - 4i,\ 6 + 2i) = (6i,\ 4 + i,\ -2 + 6i).$$

(c) $\mathbf{u} + \mathbf{v} = (10,\ 4 + 6i,\ 3 - i)$, so $\overline{\mathbf{u} + \mathbf{v}} = (10,\ 4 - 6i,\ 3 + i)$. Also

$$\overline{\mathbf{u}} + \overline{\mathbf{v}} = (6 + 4,\ 1 - 4i + 3 - 2i,\ 6 + 2i - 3 - i) = (10,\ 4 - 6i,\ 3 + i).$$

(d) $\mathbf{u} - \mathbf{v} = (2,\ -2 + 2i,\ 9 - 3i)$, so $\overline{\mathbf{u} - \mathbf{v}} = (2,\ -2 - 2i,\ 9 + 3i)$. Also

$$\overline{\mathbf{u}} - \overline{\mathbf{v}} = (6 - 4,\ 1 - 4i - 3 + 2i,\ 6 + 2i + 3 + i) = (2,\ -2 - 2i,\ 9 + 3i).$$
