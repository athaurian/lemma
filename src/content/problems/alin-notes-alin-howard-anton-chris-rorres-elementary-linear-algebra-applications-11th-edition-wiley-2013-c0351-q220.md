---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q220"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 50
question_label: "50"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q220.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 392 / book p. 378)"
rubric_files: []
has_diagram: false
---

## Problem

In the Remark following Example 8 we discussed two alternative ways to perform the calculations in the Gram-Schmidt process: normalizing each orthogonal basis vector as soon as it is calculated and scaling the orthogonal basis vectors at each step to eliminate fractions. Try these methods in Example 8.

## Hint

Example 8 applies the Gram-Schmidt process to $\mathbf{u}_{1} = (1, 1, 1)$, $\mathbf{u}_{2} = (0, 1, 1)$, $\mathbf{u}_{3} = (0, 0, 1)$ in $R^{3}$. Method 1 normalizes immediately, method 2 rescales each new vector before continuing.

## Solution

Method 1 (normalize as you go).

$\mathbf{q}_{1} = \frac{(1, 1, 1)}{\sqrt{3}}$.

$\mathbf{u}_{2} \cdot \mathbf{q}_{1} = \frac{2}{\sqrt{3}}$, so $\mathbf{u}_{2} - \frac{2}{\sqrt{3}}\mathbf{q}_{1} = \left(-\frac{2}{3}, \frac{1}{3}, \frac{1}{3}\right)$, of norm $\frac{\sqrt{6}}{3}$. Hence $\mathbf{q}_{2} = \frac{(-2, 1, 1)}{\sqrt{6}}$.

$\mathbf{u}_{3} \cdot \mathbf{q}_{1} = \frac{1}{\sqrt{3}}$ and $\mathbf{u}_{3} \cdot \mathbf{q}_{2} = \frac{1}{\sqrt{6}}$, so
$$\mathbf{u}_{3} - \frac{1}{\sqrt{3}}\mathbf{q}_{1} - \frac{1}{\sqrt{6}}\mathbf{q}_{2} = (0, 0, 1) - \frac{1}{3}(1, 1, 1) - \frac{1}{6}(-2, 1, 1) = \left(0, -\frac{1}{2}, \frac{1}{2}\right),$$
of norm $\frac{1}{\sqrt{2}}$. Hence $\mathbf{q}_{3} = \frac{(0, -1, 1)}{\sqrt{2}}$.

Method 2 (scale to clear fractions).

$\mathbf{v}_{1} = (1, 1, 1)$.

$\mathbf{v}_{2}^{\text{raw}} = \mathbf{u}_{2} - \frac{2}{3}\mathbf{v}_{1} = \left(-\frac{2}{3}, \frac{1}{3}, \frac{1}{3}\right)$, scaled by $3$ to $\mathbf{v}_{2} = (-2, 1, 1)$.

$\mathbf{v}_{3}^{\text{raw}} = \mathbf{u}_{3} - \frac{1}{3}\mathbf{v}_{1} - \frac{1}{6}\mathbf{v}_{2} = \left(0, -\frac{1}{2}, \frac{1}{2}\right)$, scaled by $2$ to $\mathbf{v}_{3} = (0, -1, 1)$.

Normalizing at the end gives $\mathbf{q}_{1} = \frac{(1, 1, 1)}{\sqrt{3}}$, $\mathbf{q}_{2} = \frac{(-2, 1, 1)}{\sqrt{6}}$, $\mathbf{q}_{3} = \frac{(0, -1, 1)}{\sqrt{2}}$, the same orthonormal basis as in Example 8. Both methods agree.
