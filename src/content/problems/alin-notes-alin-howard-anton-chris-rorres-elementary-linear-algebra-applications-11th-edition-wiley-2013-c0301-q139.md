---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q139.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: "Exercise 3"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 338
    excerpt: 'In Exercises 3–4, show that $\mathbf{u}$, $\mathbf{v}$, and $k$ satisfy Theorem 5.3.1. 3. $\mathbf{u} = (3 - 4i,\ 2 + i,\ -6i)$, $\mathbf{v} = (1 + i,\ 2 - i,\ 4)$, $k = i$'
---

## Problem

Solve the equation $i\mathbf{x} - 3\mathbf{v} = \mathbf{u}$ for $\mathbf{x}$, where $\mathbf{u}$ and $\mathbf{v}$ are the vectors in Exercise 3.

## Hint

Isolate $\mathbf{x}$ first, then divide by $i$ by multiplying with $1/i = -i$.

## Solution

From $i\mathbf{x} - 3\mathbf{v} = \mathbf{u}$ we get $i\mathbf{x} = \mathbf{u} + 3\mathbf{v}$, hence

$$\mathbf{x} = \frac{\mathbf{u} + 3\mathbf{v}}{i} = -i(\mathbf{u} + 3\mathbf{v}).$$

With $\mathbf{u} = (3 - 4i,\ 2 + i,\ -6i)$ and $\mathbf{v} = (1 + i,\ 2 - i,\ 4)$,

$$\mathbf{u} + 3\mathbf{v} = (3 - 4i + 3 + 3i,\ 2 + i + 6 - 3i,\ -6i + 12) = (6 - i,\ 8 - 2i,\ 12 - 6i).$$

Multiplying by $-i$,

$$\mathbf{x} = -i(6 - i,\ 8 - 2i,\ 12 - 6i) = (-6i + i^2,\ -8i + 2i^2,\ -12i + 6i^2) = (-1 - 6i,\ -2 - 8i,\ -6 - 12i).$$

As a check, $i\mathbf{x} = (6 - i,\ 8 - 2i,\ 12 - 6i)$ and $3\mathbf{v} = (3 + 3i,\ 6 - 3i,\ 12)$, so $i\mathbf{x} - 3\mathbf{v} = (3 - 4i,\ 2 + i,\ -6i) = \mathbf{u}$.
