---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q140.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: "Exercise 4"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 338
    excerpt: 'In Exercises 3–4, show that $\mathbf{u}$, $\mathbf{v}$, and $k$ satisfy Theorem 5.3.1. 4. $\mathbf{u} = (6,\ 1 + 4i,\ 6 - 2i)$, $\mathbf{v} = (4,\ 3 + 2i,\ i - 3)$, $k = -i$'
---

## Problem

Solve the equation $(1 + i)\mathbf{x} + 2\mathbf{u} = \mathbf{v}$ for $\mathbf{x}$, where $\mathbf{u}$ and $\mathbf{v}$ are the vectors in Exercise 4.

## Hint

Isolate $\mathbf{x}$ and divide by $1 + i$ by multiplying with its reciprocal $1/(1 + i) = (1 - i)/2$.

## Solution

From $(1 + i)\mathbf{x} + 2\mathbf{u} = \mathbf{v}$ we get $(1 + i)\mathbf{x} = \mathbf{v} - 2\mathbf{u}$, hence

$$\mathbf{x} = \frac{\mathbf{v} - 2\mathbf{u}}{1 + i} = \frac{(\mathbf{v} - 2\mathbf{u})(1 - i)}{2}.$$

With $\mathbf{u} = (6,\ 1 + 4i,\ 6 - 2i)$ and $\mathbf{v} = (4,\ 3 + 2i,\ i - 3)$,

$$\mathbf{v} - 2\mathbf{u} = (4 - 12,\ 3 + 2i - 2 - 8i,\ i - 3 - 12 + 4i) = (-8,\ 1 - 6i,\ -15 + 5i).$$

Multiplying each component by $(1 - i)/2$,

$$\mathbf{x} = \left(-4 + 4i,\ -\frac{5}{2} - \frac{7}{2}i,\ -5 + 10i\right).$$

As a check, $(1 + i)\mathbf{x} = (-8,\ 1 - 6i,\ -15 + 5i)$ and $2\mathbf{u} = (12,\ 2 + 8i,\ 12 - 4i)$, so $(1 + i)\mathbf{x} + 2\mathbf{u} = (4,\ 3 + 2i,\ -3 + i) = \mathbf{v}$.
