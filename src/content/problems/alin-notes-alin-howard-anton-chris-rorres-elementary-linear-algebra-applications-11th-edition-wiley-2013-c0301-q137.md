---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q137.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3–4, show that $\mathbf{u}$, $\mathbf{v}$, and $k$ satisfy Theorem 5.3.1.

3. $\mathbf{u} = (3 - 4i,\ 2 + i,\ -6i)$, $\mathbf{v} = (1 + i,\ 2 - i,\ 4)$, $k = i$

## Hint

Theorem 5.3.1 lists $\overline{\overline{\mathbf{u}}} = \mathbf{u}$, $\overline{k\mathbf{u}} = \overline{k}\,\overline{\mathbf{u}}$, $\overline{\mathbf{u} + \mathbf{v}} = \overline{\mathbf{u}} + \overline{\mathbf{v}}$, and $\overline{\mathbf{u} - \mathbf{v}} = \overline{\mathbf{u}} - \overline{\mathbf{v}}$. Compute both sides of each identity componentwise.

## Solution

The conjugates are

$$\overline{\mathbf{u}} = (3 + 4i,\ 2 - i,\ 6i), \qquad \overline{\mathbf{v}} = (1 - i,\ 2 + i,\ 4), \qquad \overline{k} = -i.$$

(a) $\overline{\overline{\mathbf{u}}} = \overline{(3 + 4i,\ 2 - i,\ 6i)} = (3 - 4i,\ 2 + i,\ -6i) = \mathbf{u}$.

(b) $k\mathbf{u} = i(3 - 4i,\ 2 + i,\ -6i) = (3i + 4,\ 2i - 1,\ 6) = (4 + 3i,\ -1 + 2i,\ 6)$, so

$$\overline{k\mathbf{u}} = (4 - 3i,\ -1 - 2i,\ 6).$$

On the other side,

$$\overline{k}\,\overline{\mathbf{u}} = -i(3 + 4i,\ 2 - i,\ 6i) = (4 - 3i,\ -1 - 2i,\ 6).$$

(c) $\mathbf{u} + \mathbf{v} = (4 - 3i,\ 4,\ 4 - 6i)$, so $\overline{\mathbf{u} + \mathbf{v}} = (4 + 3i,\ 4,\ 4 + 6i)$. Also

$$\overline{\mathbf{u}} + \overline{\mathbf{v}} = (3 + 4i + 1 - i,\ 2 - i + 2 + i,\ 6i + 4) = (4 + 3i,\ 4,\ 4 + 6i).$$

(d) $\mathbf{u} - \mathbf{v} = (2 - 5i,\ 2i,\ -4 - 6i)$, so $\overline{\mathbf{u} - \mathbf{v}} = (2 + 5i,\ -2i,\ -4 + 6i)$. Also

$$\overline{\mathbf{u}} - \overline{\mathbf{v}} = (3 + 4i - 1 + i,\ 2 - i - 2 - i,\ 6i - 4) = (2 + 5i,\ -2i,\ -4 + 6i).$$
