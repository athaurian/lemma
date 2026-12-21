---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

The set of all pairs of real numbers of the form $(1, x)$ with the operations
$$(1, y) + (1, y') = (1, y + y') \quad \text{and} \quad k(1, y) = (1, ky).$$

## Hint

Every vector has first component $1$. Identify the zero vector and the negative, then check the axioms against the corresponding facts about real numbers.

## Solution

The set $V = \{(1, x) : x \in \mathbb{R}\}$ is closed under both operations, which return vectors of the same form. The zero vector is $(1, 0)$, since $(1, y) + (1, 0) = (1, y)$, and the negative of $(1, y)$ is $(1, -y)$, since $(1, y) + (1, -y) = (1, 0)$. The remaining axioms reduce to properties of real numbers:
$$k\big((1, y) + (1, y')\big) = k(1, y + y') = (1, k(y + y')) = (1, ky) + (1, ky') = k(1, y) + k(1, y'),$$
$$(k + m)(1, y) = (1, (k + m)y) = (1, ky) + (1, my) = k(1, y) + m(1, y),$$
$$k\big(m(1, y)\big) = k(1, my) = (1, kmy) = (km)(1, y), \qquad 1(1, y) = (1, y).$$
Commutativity and associativity follow the same way, so all ten axioms hold and $V$ is a vector space.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 11. Vector space
