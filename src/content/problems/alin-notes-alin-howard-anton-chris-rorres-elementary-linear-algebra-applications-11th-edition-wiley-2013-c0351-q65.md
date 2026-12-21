---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q65.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 367 / book p. 353)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–16, a sequence of sample points is given. Use the evaluation inner product on $P_3$ at those sample points to find $\langle \mathbf{p}, \mathbf{q} \rangle$ for the polynomials

$$\mathbf{p} = x + x^3 \quad \text{and} \quad \mathbf{q} = 1 + x^2.$$

$$x_0 = -2, \quad x_1 = -1, \quad x_2 = 0, \quad x_3 = 1$$

## Hint

For the evaluation inner product, $\langle \mathbf{p}, \mathbf{q} \rangle = \mathbf{p}(x_0)\mathbf{q}(x_0) + \mathbf{p}(x_1)\mathbf{q}(x_1) + \mathbf{p}(x_2)\mathbf{q}(x_2) + \mathbf{p}(x_3)\mathbf{q}(x_3)$.

## Solution

Evaluate both polynomials at the four sample points:

$$x = -2: \quad \mathbf{p}(-2) = -2 - 8 = -10, \qquad \mathbf{q}(-2) = 1 + 4 = 5,$$

$$x = -1: \quad \mathbf{p}(-1) = -1 - 1 = -2, \qquad \mathbf{q}(-1) = 1 + 1 = 2,$$

$$x = 0: \quad \mathbf{p}(0) = 0, \qquad \mathbf{q}(0) = 1,$$

$$x = 1: \quad \mathbf{p}(1) = 1 + 1 = 2, \qquad \mathbf{q}(1) = 1 + 1 = 2.$$

Then

$$\langle \mathbf{p}, \mathbf{q} \rangle = (-10)(5) + (-2)(2) + (0)(1) + (2)(2) = -50 - 4 + 0 + 4 = -50.$$
