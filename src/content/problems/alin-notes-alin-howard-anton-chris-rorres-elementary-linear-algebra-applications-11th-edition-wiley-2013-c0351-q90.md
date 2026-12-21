---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q90"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q90.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) In Exericses 39–40, use the inner product

$$\langle f, g \rangle = \int_{0}^{1} f(x)g(x)dx$$

on $C[0, 1]$ to compute $\langle f, g \rangle$.

$$f = x, \quad g = e^x$$

## Hint

Integrate $x e^x$ by parts, taking $u = x$ and $dv = e^x\,dx$.

## Solution

$$\langle f, g \rangle = \int_{0}^{1} x e^x\,dx.$$

Integrating by parts with $u = x$ and $dv = e^x\,dx$ gives $du = dx$ and $v = e^x$, so

$$\int x e^x\,dx = x e^x - \int e^x\,dx = x e^x - e^x = (x - 1)e^x.$$

Therefore

$$\langle f, g \rangle = \left[(x - 1)e^x\right]_{0}^{1} = (0)e - (-1)e^0 = 1.$$
