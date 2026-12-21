---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 50
question_label: "50"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

50. Prove that Formula (4) holds for all nonzero vectors $u$ and $v$ in a real inner product space $V$.

Formula (4) is
$$\langle u, v\rangle^2 \le \langle u, u\rangle\langle v, v\rangle.$$

## Hint

Subtract from $v$ its projection onto $u$, and use the positivity axiom on the resulting vector.

## Solution

Since $u \neq 0$, we have $\langle u, u\rangle > 0$. Let
$$z = v - \frac{\langle v, u\rangle}{\langle u, u\rangle}u.$$
Then $z$ is orthogonal to $u$:
$$\langle z, u\rangle = \langle v, u\rangle - \frac{\langle v, u\rangle}{\langle u, u\rangle}\langle u, u\rangle = 0.$$
By the positivity axiom, $0 \le \langle z, z\rangle$. Expanding,
$$\langle z, z\rangle = \langle v, v\rangle - 2\frac{\langle v, u\rangle}{\langle u, u\rangle}\langle v, u\rangle + \frac{\langle v, u\rangle^2}{\langle u, u\rangle^2}\langle u, u\rangle = \langle v, v\rangle - \frac{\langle u, v\rangle^2}{\langle u, u\rangle}.$$
Hence $\frac{\langle u, v\rangle^2}{\langle u, u\rangle} \le \langle v, v\rangle$, and multiplying by $\langle u, u\rangle > 0$ gives
$$\langle u, v\rangle^2 \le \langle u, u\rangle\langle v, v\rangle.$$
