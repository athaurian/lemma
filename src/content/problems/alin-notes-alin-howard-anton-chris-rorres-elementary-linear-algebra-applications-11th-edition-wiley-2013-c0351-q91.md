---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

Prove parts (a) and (b) of Theorem 6.1.1.

Theorem 6.1.1 states that if $\mathbf{u}$ and $\mathbf{v}$ are vectors in a real inner product space $V$, and if $k$ is a scalar, then:

(a) $\|\mathbf{v}\| \ge 0$ with equality if and only if $\mathbf{v} = \mathbf{0}$.

(b) $\|k\mathbf{v}\| = |k|\|\mathbf{v}\|$.

## Hint

Use the definition $\|\mathbf{v}\| = \sqrt{\langle \mathbf{v}, \mathbf{v} \rangle}$ together with Axiom 4 (positivity and definiteness) for (a), and expand $\|k\mathbf{v}\|^2 = \langle k\mathbf{v}, k\mathbf{v} \rangle$ for (b).

## Solution

(a) By definition $\|\mathbf{v}\| = \sqrt{\langle \mathbf{v}, \mathbf{v} \rangle}$. Axiom 4 says $\langle \mathbf{v}, \mathbf{v} \rangle \ge 0$, so the square root is a nonnegative real number, that is, $\|\mathbf{v}\| \ge 0$. Also, $\|\mathbf{v}\| = 0$ if and only if $\langle \mathbf{v}, \mathbf{v} \rangle = 0$, which by Axiom 4 holds if and only if $\mathbf{v} = \mathbf{0}$.

(b) First compute the square of the left side. Using Axiom 3 (homogeneity) and Axiom 1 (symmetry),

$$\|k\mathbf{v}\|^2 = \langle k\mathbf{v}, k\mathbf{v} \rangle = k\langle \mathbf{v}, k\mathbf{v} \rangle = k\langle k\mathbf{v}, \mathbf{v} \rangle = k^2\langle \mathbf{v}, \mathbf{v} \rangle = k^2\|\mathbf{v}\|^2.$$

Both $\|k\mathbf{v}\|$ and $\|\mathbf{v}\|$ are nonnegative, and $\sqrt{k^2} = |k|$, so taking nonnegative square roots gives

$$\|k\mathbf{v}\| = |k|\|\mathbf{v}\|.$$
