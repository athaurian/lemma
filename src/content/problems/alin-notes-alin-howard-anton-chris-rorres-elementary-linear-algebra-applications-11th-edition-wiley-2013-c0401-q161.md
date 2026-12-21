---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q161"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 443 / book p. 429)"
rubric_files: []
has_diagram: false
---

## Problem

36. Prove: If $b \neq 0$, then the cross product term can be eliminated from the quadratic form $ax^2 + 2bxy + cy^2$ by rotating the coordinate axes through an angle $\theta$ that satisfies the equation
$$\cot 2\theta = \frac{a - c}{2b}$$

## Hint

Substitute $x = x'\cos\theta - y'\sin\theta$, $y = x'\sin\theta + y'\cos\theta$ and set the coefficient of $x'y'$ equal to zero.

## Solution

Under the rotation
$$x = x'\cos\theta - y'\sin\theta, \qquad y = x'\sin\theta + y'\cos\theta,$$
the cross product term of $ax^2 + 2bxy + cy^2$ becomes $2b'x'y'$ with
$$b' = (c - a)\sin\theta\cos\theta + b(\cos^2\theta - \sin^2\theta) = \frac{c-a}{2}\sin 2\theta + b\cos 2\theta.$$
Setting $b' = 0$ gives $b\cos 2\theta = \frac{a-c}{2}\sin 2\theta$. Since $b \neq 0$, dividing by $2b\sin 2\theta$ yields
$$\cot 2\theta = \frac{a-c}{2b}.$$
