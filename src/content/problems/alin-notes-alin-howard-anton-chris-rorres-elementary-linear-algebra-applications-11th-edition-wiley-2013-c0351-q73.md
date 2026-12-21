---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q73.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 367 / book p. 353)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23–24, let

$$\mathbf{p} = x + x^3 \quad \text{and} \quad \mathbf{q} = 1 + x^2.$$

Find $\|\mathbf{p}\|$ and $d(\mathbf{p}, \mathbf{q})$ relative to the evaluation inner product on $P_3$ at the stated sample points.

$$x_0 = -2, \quad x_1 = -1, \quad x_2 = 0, \quad x_3 = 1$$

## Hint

The evaluation inner product is $\langle \mathbf{p}, \mathbf{q} \rangle = \sum_{i=0}^{3} \mathbf{p}(x_i)\mathbf{q}(x_i)$, so $\|\mathbf{p}\|^2 = \sum_{i} \mathbf{p}(x_i)^2$ and $d(\mathbf{p}, \mathbf{q}) = \|\mathbf{p} - \mathbf{q}\|$.

## Solution

At the sample points, $\mathbf{p}(x) = x + x^3$ takes the values $-10, -2, 0, 2$ and $\mathbf{q}(x) = 1 + x^2$ takes the values $5, 2, 1, 2$.

$$\|\mathbf{p}\| = \sqrt{(-10)^2 + (-2)^2 + 0^2 + 2^2} = \sqrt{100 + 4 + 0 + 4} = \sqrt{108} = 6\sqrt{3}.$$

The values of $\mathbf{p} - \mathbf{q}$ are $-15, -4, -1, 0$, so

$$d(\mathbf{p}, \mathbf{q}) = \sqrt{(-15)^2 + (-4)^2 + (-1)^2 + 0^2} = \sqrt{225 + 16 + 1 + 0} = \sqrt{242} = 11\sqrt{2}.$$
