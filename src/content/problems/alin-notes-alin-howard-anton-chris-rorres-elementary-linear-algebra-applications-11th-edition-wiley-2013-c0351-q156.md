---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

46. Use the Cauchy–Schwarz inequality to prove that for all real values of $a$, $b$, and $\theta$,
$$(a\cos\theta + b\sin\theta)^2 \le a^2 + b^2.$$

## Hint

Apply the Cauchy–Schwarz inequality in $R^2$ to $u = (a, b)$ and $v = (\cos\theta, \sin\theta)$.

## Solution

Let $u = (a, b)$ and $v = (\cos\theta, \sin\theta)$ in $R^2$ with the Euclidean inner product. Then
$$\langle u, v\rangle = a\cos\theta + b\sin\theta, \qquad \|u\|^2 = a^2 + b^2, \qquad \|v\|^2 = \cos^2\theta + \sin^2\theta = 1.$$
The Cauchy–Schwarz inequality $\langle u, v\rangle^2 \le \|u\|^2\|v\|^2$ gives
$$(a\cos\theta + b\sin\theta)^2 \le (a^2 + b^2)\cdot 1 = a^2 + b^2.$$
