---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.11 (Computed Tomography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1011"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 637 / book p. 623)"
rubric_files: []
references:
  - kind: theorem
    label: "Theorem 10.11.1"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 633
    excerpt: "Let $L$ be a line in $R^2$ with equation $a^Tx = b$, and let $x^*$ be any point in $R^2$. Then the orthogonal projection, $x_p$, of $x^*$ onto $L$ is given by $x_p = x^* + \\frac{b - a^Tx^*}{a^Ta}a$."
has_diagram: false
---

## Problem

Prove Theorem 10.11.1 by verifying that

(a) the point $x_p$ as defined in the theorem lies on the line $a^Tx = b$ (i.e., $a^Tx_p = b$).

(b) the vector $x_p - x^*$ is orthogonal to the line $a^Tx = b$ (i.e., $x_p - x^*$ is parallel to $a$).

## Hint

The theorem defines $x_p = x^* + \frac{b - a^Tx^*}{a^Ta}a$. Compute $a^Tx_p$ and $x_p - x^*$ directly.

## Solution

The theorem defines
$$x_p = x^* + \frac{b - a^Tx^*}{a^Ta}a.$$

**(a)** Taking the dot product with $a$,
$$a^Tx_p = a^Tx^* + \frac{b - a^Tx^*}{a^Ta}(a^Ta) = a^Tx^* + b - a^Tx^* = b,$$
so $x_p$ lies on the line $a^Tx = b$.

**(b)**
$$x_p - x^* = \frac{b - a^Tx^*}{a^Ta}a,$$
which is a scalar multiple of $a$, so $x_p - x^*$ is parallel to $a$. The vector $a$ is normal to the line $a^Tx = b$: for any two points $u, v$ on the line, $a^T(u - v) = b - b = 0$, so $a$ is orthogonal to the direction $u - v$ of the line. Hence $x_p - x^*$ is orthogonal to the line.

Together, (a) and (b) say that $x_p$ is the point of the line such that the segment from $x^*$ to $x_p$ meets the line at a right angle, which is exactly the orthogonal projection of $x^*$ onto the line.
