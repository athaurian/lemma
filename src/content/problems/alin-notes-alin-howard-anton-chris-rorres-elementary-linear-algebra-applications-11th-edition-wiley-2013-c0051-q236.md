---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q236"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q236.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 97 / book p. 83)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T:R^2\to R^2$ be a linear operator for which the images of the standard basis vectors for $R^2$ are $T(\mathbf{e}_1)=(a,b)$ and $T(\mathbf{e}_2)=(c,d)$. Find $T(1,1)$.

## Hint

$(1,1)=\mathbf{e}_1+\mathbf{e}_2$ and $T$ is additive.

## Solution

$$T(1,1)=T(\mathbf{e}_1+\mathbf{e}_2)=T(\mathbf{e}_1)+T(\mathbf{e}_2)=(a,b)+(c,d)=(a+c,\ b+d).$$
