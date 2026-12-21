---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q70.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 367 / book p. 353)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19–20, find $\|\mathbf{p}\|$ and $d(\mathbf{p}, \mathbf{q})$ relative to the standard inner product on $P_2$.

$$\mathbf{p} = -5 + 2x + x^2, \qquad \mathbf{q} = 3 + 2x - 4x^2$$

## Hint

For the standard inner product on $P_2$, $\|\mathbf{p}\| = \sqrt{a_0^2 + a_1^2 + a_2^2}$ and $d(\mathbf{p}, \mathbf{q}) = \|\mathbf{p} - \mathbf{q}\|$.

## Solution

The standard inner product is the dot product of coefficient vectors. For $\mathbf{p} = -5 + 2x + x^2$,

$$\|\mathbf{p}\| = \sqrt{(-5)^2 + 2^2 + 1^2} = \sqrt{25 + 4 + 1} = \sqrt{30}.$$

Now $\mathbf{p} - \mathbf{q} = -8 + 0x + 5x^2$, so

$$d(\mathbf{p}, \mathbf{q}) = \|\mathbf{p} - \mathbf{q}\| = \sqrt{(-8)^2 + 0^2 + 5^2} = \sqrt{64 + 25} = \sqrt{89}.$$
